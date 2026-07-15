"""Policy — port of policy.ts."""
from __future__ import annotations

from typing import List, Optional

from mare.types_models import (
    ActionRecommendation,
    DiagnosticState,
    PrerequisiteInfo,
    SkillId,
)

DEFAULT_POLICY_CONFIG = {
    "high_mastery_threshold": 0.8,
    "mid_mastery_threshold": 0.5,
    "low_mastery_threshold": 0.4,
    "very_low_mastery_threshold": 0.2,
    "high_uncertainty_threshold": 0.4,
    "large_confidence_gap_threshold": 0.3,
}


def decide_actions_for_skill(
    diag: DiagnosticState,
    config: Optional[dict] = None,
    prereq_info: Optional[PrerequisiteInfo] = None,
) -> List[ActionRecommendation]:
    cfg = {**DEFAULT_POLICY_CONFIG, **(config or {})}
    actions: List[ActionRecommendation] = []
    skill: SkillId = diag.skill_id

    high_mastery_threshold = cfg["high_mastery_threshold"]
    mid_mastery_threshold = cfg["mid_mastery_threshold"]
    low_mastery_threshold = cfg["low_mastery_threshold"]
    very_low_mastery_threshold = cfg["very_low_mastery_threshold"]
    high_uncertainty_threshold = cfg["high_uncertainty_threshold"]
    large_confidence_gap_threshold = cfg["large_confidence_gap_threshold"]

    mastery = diag.mastery_probability
    uncertainty = diag.uncertainty

    if diag.misconception_tags:
        actions.append(
            ActionRecommendation(
                action_type="diagnose_and_fix",
                target_skill=skill,
                priority=1,
                reason_codes=["misconception_detected"]
                + [f"misconception:{t}" for t in diag.misconception_tags],
            )
        )
        return actions

    if diag.confidence_gap >= large_confidence_gap_threshold:
        actions.append(
            ActionRecommendation(
                action_type="ground_confidence",
                target_skill=skill,
                priority=2,
                reason_codes=["large_confidence_gap"],
            )
        )

    if prereq_info and prereq_info.prerequisite_masteries:
        weak_prereqs = [
            (sid, m)
            for sid, m in prereq_info.prerequisite_masteries.items()
            if m < low_mastery_threshold
        ]
        if weak_prereqs and mastery < mid_mastery_threshold:
            actions.append(
                ActionRecommendation(
                    action_type="mixed_review",
                    target_skill=skill,
                    priority=3,
                    reason_codes=["weak_prerequisites"]
                    + [f"prereq:{sid}" for sid, _ in weak_prereqs],
                )
            )
            return actions

    if mastery >= high_mastery_threshold and uncertainty < high_uncertainty_threshold:
        actions.append(
            ActionRecommendation(
                action_type="challenge_extension",
                target_skill=skill,
                priority=4,
                reason_codes=["high_mastery_low_uncertainty"],
            )
        )
    elif (
        mastery >= mid_mastery_threshold
        and mastery < high_mastery_threshold
        and uncertainty < high_uncertainty_threshold
    ):
        actions.append(
            ActionRecommendation(
                action_type="targeted_practice",
                target_skill=skill,
                priority=4,
                reason_codes=["mid_mastery_low_uncertainty"],
            )
        )
    elif mastery <= low_mastery_threshold:
        if mastery <= very_low_mastery_threshold:
            actions.append(
                ActionRecommendation(
                    action_type="scaffold_heavy",
                    target_skill=skill,
                    priority=4,
                    reason_codes=["very_low_mastery"],
                )
            )
        else:
            actions.append(
                ActionRecommendation(
                    action_type="scaffold_light",
                    target_skill=skill,
                    priority=4,
                    reason_codes=["low_mastery"],
                )
            )
    elif uncertainty >= high_uncertainty_threshold:
        actions.append(
            ActionRecommendation(
                action_type="probe",
                target_skill=skill,
                priority=4,
                reason_codes=["high_uncertainty"],
            )
        )
    else:
        actions.append(
            ActionRecommendation(
                action_type="probe",
                target_skill=skill,
                priority=4,
                reason_codes=["mid_mastery_high_uncertainty"],
            )
        )

    return actions
