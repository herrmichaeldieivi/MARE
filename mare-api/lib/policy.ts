import type { ActionRecommendation, DiagnosticState, SkillId } from "./types";

interface PolicyConfig {
  highMasteryThreshold: number;
  midMasteryThreshold: number;
  lowMasteryThreshold: number;
  veryLowMasteryThreshold: number;
  highUncertaintyThreshold: number;
  largeConfidenceGapThreshold: number;
}

const DEFAULT_POLICY_CONFIG: PolicyConfig = {
  highMasteryThreshold: 0.8,
  midMasteryThreshold: 0.5,
  lowMasteryThreshold: 0.4,
  veryLowMasteryThreshold: 0.2,
  highUncertaintyThreshold: 0.4,
  largeConfidenceGapThreshold: 0.3,
};

export interface PrerequisiteInfo {
  skillId: SkillId;
  prerequisiteSkillIds: SkillId[];
  prerequisiteMasteries?: Map<SkillId, number>;
}

export function decideActionsForSkill(
  diag: DiagnosticState,
  config: PolicyConfig = DEFAULT_POLICY_CONFIG,
  prereqInfo?: PrerequisiteInfo
): ActionRecommendation[] {
  const actions: ActionRecommendation[] = [];
  const skill = diag.skillId;
  const { highMasteryThreshold, midMasteryThreshold, lowMasteryThreshold, veryLowMasteryThreshold, highUncertaintyThreshold, largeConfidenceGapThreshold } = config;
  const mastery = diag.masteryProbability;
  const uncertainty = diag.uncertainty;

  if (diag.misconceptionTags.length > 0) {
    actions.push({ actionType: "diagnose_and_fix", targetSkill: skill, priority: 1, reasonCodes: ["misconception_detected", ...diag.misconceptionTags.map((t) => `misconception:${t}`)] });
    return actions;
  }

  if (diag.confidenceGap >= largeConfidenceGapThreshold) {
    actions.push({ actionType: "ground_confidence", targetSkill: skill, priority: 2, reasonCodes: ["large_confidence_gap"] });
  }

  if (prereqInfo?.prerequisiteMasteries) {
    const weakPrereqs = Array.from(prereqInfo.prerequisiteMasteries.entries()).filter(([_, m]) => m < lowMasteryThreshold);
    if (weakPrereqs.length > 0 && mastery < midMasteryThreshold) {
      actions.push({ actionType: "mixed_review", targetSkill: skill, priority: 3, reasonCodes: ["weak_prerequisites", ...weakPrereqs.map(([id]) => `prereq:${id}`)] });
      return actions;
    }
  }

  if (mastery >= highMasteryThreshold && uncertainty < highUncertaintyThreshold) {
    actions.push({ actionType: "challenge_extension", targetSkill: skill, priority: 4, reasonCodes: ["high_mastery_low_uncertainty"] });
  } else if (mastery >= midMasteryThreshold && mastery < highMasteryThreshold && uncertainty < highUncertaintyThreshold) {
    actions.push({ actionType: "targeted_practice", targetSkill: skill, priority: 4, reasonCodes: ["mid_mastery_low_uncertainty"] });
  } else if (mastery <= lowMasteryThreshold) {
    actions.push({ actionType: mastery <= veryLowMasteryThreshold ? "scaffold_heavy" : "scaffold_light", targetSkill: skill, priority: 4, reasonCodes: [mastery <= veryLowMasteryThreshold ? "very_low_mastery" : "low_mastery"] });
  } else if (uncertainty >= highUncertaintyThreshold) {
    actions.push({ actionType: "probe", targetSkill: skill, priority: 4, reasonCodes: ["high_uncertainty"] });
  } else {
    actions.push({ actionType: "probe", targetSkill: skill, priority: 4, reasonCodes: ["mid_mastery_high_uncertainty"] });
  }

  return actions;
}
