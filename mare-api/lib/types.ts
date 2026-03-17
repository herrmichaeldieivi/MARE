export type SkillId = string;
export type StudentId = string;

export interface EvidenceEvent {
  studentId: StudentId;
  skillId: SkillId;
  timestamp: number;
  correct: 0 | 1;
  confidence?: number;
  timeToAnswerMs?: number;
  metadata?: Record<string, unknown>;
}

export interface SkillState {
  studentId: StudentId;
  skillId: SkillId;
  masteryProbability: number;
  evidenceCount: number;
  lastUpdatedAt: number | null;
  paramsVersion: string;
}

export interface BktParameters {
  pL0: number;
  pT: number;
  pS: number;
  pG: number;
  version: string;
}

export type MisconceptionTag =
  | "superficial_correctness"
  | "persistent_misconception"
  | "guessing_pattern";

export interface DiagnosticState {
  studentId: StudentId;
  skillId: SkillId;
  masteryProbability: number;
  uncertainty: number;
  misconceptionTags: MisconceptionTag[];
  confidenceGap: number;
}

export type ActionType =
  | "probe"
  | "targeted_practice"
  | "scaffold_light"
  | "scaffold_heavy"
  | "challenge_extension"
  | "mixed_review"
  | "diagnose_and_fix"
  | "ground_confidence";

export interface ActionRecommendation {
  actionType: ActionType;
  targetSkill: SkillId;
  priority: number;
  reasonCodes: string[];
}
