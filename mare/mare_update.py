"""MARE update orchestrator — port of mareUpdate (api.ts)."""
from __future__ import annotations

from mare.bkt import DEFAULT_BKT_PARAMS, initial_skill_state, update_skill_state
from mare.rules import build_diagnostic_state
from mare.types_models import EvidenceEvent, MareUpdateInput, MareUpdateOutput, SkillState


def mare_update(inp: MareUpdateInput) -> MareUpdateOutput:
    event = inp.event
    previous_state = inp.previous_state
    recent_events_for_skill = inp.recent_events_for_skill

    prior_state = previous_state or initial_skill_state(
        event.student_id, event.skill_id, DEFAULT_BKT_PARAMS
    )

    new_state = update_skill_state(prior_state, event, DEFAULT_BKT_PARAMS)

    all_events = sorted(
        [*recent_events_for_skill, event],
        key=lambda e: e.timestamp,
    )

    diagnostic = build_diagnostic_state(new_state, all_events)

    return MareUpdateOutput(new_state=new_state, diagnostic=diagnostic)
