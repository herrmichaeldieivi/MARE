import type { DiagnosticState, EvidenceEvent, MisconceptionTag, SkillState } from "./types";

export function computeUncertainty(mastery: number): number {
  const centered = 1 - Math.abs(mastery - 0.5) * 2;
  return Math.max(0, Math.min(1, centered));
}

export function computeConfidenceGap(events: EvidenceEvent[], mastery: number): number {
  const confidences = events
    .map((e) => e.confidence)
    .filter((c): c is number => typeof c === "number");
  if (confidences.length === 0) return 0;
  const avg = confidences.reduce((sum, c) => sum + c, 0) / confidences.length;
  return Math.abs(avg - mastery);
}

export function detectMisconceptions(ctx: {
  recentEvents: EvidenceEvent[];
  skillState: SkillState;
}): MisconceptionTag[] {
  const tags: MisconceptionTag[] = [];
  const { recentEvents, skillState } = ctx;
  if (recentEvents.length === 0) return tags;

  const superficialSignals = recentEvents.filter((e) => {
    const fast = typeof e.timeToAnswerMs === "number" && e.timeToAnswerMs < 2500;
    const veryConfident = typeof e.confidence === "number" && e.confidence >= 0.85;
    return e.correct === 1 && (fast || veryConfident);
  });
  if (superficialSignals.length >= 3 && skillState.masteryProbability < 0.75) {
    tags.push("superficial_correctness");
  }

  const errorCounts = new Map<string, number>();
  for (const e of recentEvents) {
    if (e.correct === 0 && e.metadata && "error_code" in e.metadata) {
      const code = String(e.metadata.error_code);
      errorCounts.set(code, (errorCounts.get(code) ?? 0) + 1);
    }
  }
  if (Array.from(errorCounts.values()).some((n) => n >= 3)) {
    tags.push("persistent_misconception");
  }

  const lastFive = recentEvents.slice(-5);
  const correctInLastFive = lastFive.filter((e) => e.correct === 1);
  const fastCorrectInLastFive = correctInLastFive.filter(
    (e) => typeof e.timeToAnswerMs === "number" && e.timeToAnswerMs < 2000
  );
  if (correctInLastFive.length >= 3 && skillState.masteryProbability < 0.6 && fastCorrectInLastFive.length >= 2) {
    tags.push("guessing_pattern");
  }

  return tags;
}

export function buildDiagnosticState(
  skillState: SkillState,
  recentEvents: EvidenceEvent[]
): DiagnosticState {
  return {
    studentId: skillState.studentId,
    skillId: skillState.skillId,
    masteryProbability: skillState.masteryProbability,
    uncertainty: computeUncertainty(skillState.masteryProbability),
    misconceptionTags: detectMisconceptions({ recentEvents, skillState }),
    confidenceGap: computeConfidenceGap(recentEvents, skillState.masteryProbability),
  };
}
