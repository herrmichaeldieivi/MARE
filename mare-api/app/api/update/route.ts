import type { NextRequest } from "next/server";
import { validateApiKey, unauthorizedResponse, errorResponse, successResponse } from "@/lib/auth";
import { updateSkillState, initialSkillState, DEFAULT_BKT_PARAMS } from "@/lib/bkt";
import { buildDiagnosticState } from "@/lib/rules";
import { decideActionsForSkill } from "@/lib/policy";
import type { EvidenceEvent, SkillState } from "@/lib/types";

export const runtime = "edge";

/**
 * POST /api/update
 *
 * The main MARE endpoint. Takes an evidence event + previous state,
 * returns updated state + diagnostic + action recommendations.
 *
 * Headers:
 *   x-api-key: your MARE API key
 *
 * Body:
 * {
 *   event: EvidenceEvent,
 *   previousState: SkillState | null,
 *   recentEvents: EvidenceEvent[]   // ordered oldest → newest
 * }
 *
 * Response:
 * {
 *   newState: SkillState,
 *   diagnostic: DiagnosticState,
 *   actions: ActionRecommendation[]
 * }
 */
export async function POST(req: NextRequest) {
  if (!validateApiKey(req)) return unauthorizedResponse();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorResponse("Invalid JSON body");
  }

  const { event, previousState, recentEvents } = body as {
    event: EvidenceEvent;
    previousState: SkillState | null;
    recentEvents: EvidenceEvent[];
  };

  // Validate required fields
  if (!event) return errorResponse("Missing required field: event");
  if (!event.studentId || !event.skillId) return errorResponse("event must include studentId and skillId");
  if (event.correct !== 0 && event.correct !== 1) return errorResponse("event.correct must be 0 or 1");
  if (!event.timestamp) return errorResponse("event.timestamp required");

  try {
    // 1. Run BKT update
    const newState = updateSkillState(
      previousState ?? null,
      event,
      DEFAULT_BKT_PARAMS
    );

    // 2. Build diagnostic from updated state + all events
    const allEvents = [...(recentEvents ?? []), event].sort((a, b) => a.timestamp - b.timestamp);
    const diagnostic = buildDiagnosticState(newState, allEvents);

    // 3. Get action recommendations
    const actions = decideActionsForSkill(diagnostic);

    return successResponse({ newState, diagnostic, actions });
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : "Internal error", 500);
  }
}
