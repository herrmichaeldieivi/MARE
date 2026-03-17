import type { NextRequest } from "next/server";
import { validateApiKey, unauthorizedResponse, errorResponse, successResponse } from "@/lib/auth";
import { buildDiagnosticState } from "@/lib/rules";
import { decideActionsForSkill } from "@/lib/policy";
import type { EvidenceEvent, SkillState } from "@/lib/types";

export const runtime = "edge";

/**
 * POST /api/diagnose
 *
 * Returns diagnostic + action recommendations for a given skill state
 * without updating the state. Use this when you want to read MARE's
 * assessment without recording a new evidence event.
 *
 * Headers:
 *   x-api-key: your MARE API key
 *
 * Body:
 * {
 *   skillState: SkillState,
 *   recentEvents: EvidenceEvent[]
 * }
 *
 * Response:
 * {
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

  const { skillState, recentEvents } = body as {
    skillState: SkillState;
    recentEvents: EvidenceEvent[];
  };

  if (!skillState) return errorResponse("Missing required field: skillState");
  if (!skillState.studentId || !skillState.skillId) return errorResponse("skillState must include studentId and skillId");

  try {
    const diagnostic = buildDiagnosticState(skillState, recentEvents ?? []);
    const actions = decideActionsForSkill(diagnostic);
    return successResponse({ diagnostic, actions });
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : "Internal error", 500);
  }
}
