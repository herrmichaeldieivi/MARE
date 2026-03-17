import type { BktParameters, EvidenceEvent, SkillState } from "./types";

export const DEFAULT_BKT_PARAMS: BktParameters = {
  pL0: 0.5,
  pT: 0.1,
  pS: 0.1,
  pG: 0.2,
  version: "v1-fixed",
};

function clamp01(x: number): number {
  if (x < 0) return 0;
  if (x > 1) return 1;
  return x;
}

export function validateBktParams(params: BktParameters): void {
  const { pL0, pT, pS, pG } = params;
  if (pL0 < 0 || pL0 > 1) throw new Error(`Invalid pL0: ${pL0}`);
  if (pT < 0 || pT > 1) throw new Error(`Invalid pT: ${pT}`);
  if (pS < 0 || pS > 1) throw new Error(`Invalid pS: ${pS}`);
  if (pG < 0 || pG > 1) throw new Error(`Invalid pG: ${pG}`);
  if (pS + pG > 1) throw new Error(`Invalid BKT params: pS + pG exceeds 1.0`);
}

function validateEvent(event: EvidenceEvent): void {
  if (event.correct !== 0 && event.correct !== 1)
    throw new Error(`Invalid event.correct: must be 0 or 1`);
  if (!event.studentId || !event.skillId)
    throw new Error("Missing studentId or skillId");
  if (!event.timestamp) throw new Error("Missing timestamp");
}

function posteriorGivenCorrect(prior: number, params: BktParameters): number {
  const { pS, pG } = params;
  const num = prior * (1 - pS);
  const den = num + (1 - prior) * pG;
  if (den === 0) return prior;
  return clamp01(num / den);
}

function posteriorGivenIncorrect(prior: number, params: BktParameters): number {
  const { pS, pG } = params;
  const num = prior * pS;
  const den = num + (1 - prior) * (1 - pG);
  if (den === 0) return prior;
  return clamp01(num / den);
}

function applyTransition(posterior: number, params: BktParameters): number {
  return clamp01(posterior + (1 - posterior) * params.pT);
}

export function initialSkillState(
  studentId: string,
  skillId: string,
  params: BktParameters = DEFAULT_BKT_PARAMS
): SkillState {
  validateBktParams(params);
  return {
    studentId,
    skillId,
    masteryProbability: params.pL0,
    evidenceCount: 0,
    lastUpdatedAt: null,
    paramsVersion: params.version,
  };
}

export function updateSkillState(
  previous: SkillState | null,
  event: EvidenceEvent,
  params: BktParameters = DEFAULT_BKT_PARAMS
): SkillState {
  validateEvent(event);
  validateBktParams(params);

  const priorState =
    previous ?? initialSkillState(event.studentId, event.skillId, params);

  if (priorState.paramsVersion !== params.version) {
    return {
      ...initialSkillState(event.studentId, event.skillId, params),
      evidenceCount: 1,
      lastUpdatedAt: event.timestamp,
    };
  }

  const prior = priorState.masteryProbability;
  const posterior =
    event.correct === 1
      ? posteriorGivenCorrect(prior, params)
      : posteriorGivenIncorrect(prior, params);

  return {
    ...priorState,
    masteryProbability: applyTransition(posterior, params),
    evidenceCount: priorState.evidenceCount + 1,
    lastUpdatedAt: event.timestamp,
    paramsVersion: params.version,
  };
}
