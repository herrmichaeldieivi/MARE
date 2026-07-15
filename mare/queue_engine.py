"""
Queue engine — decides what lesson a user gets next.
Pure functions: input is user state, output is ordered QueueItem list.
"""
from datetime import datetime, timezone
from dataclasses import dataclass
from typing import List

from mare.bkt import SkillState, is_mastered


@dataclass
class LessonLock:
    lesson_id: str
    locked_until: datetime


@dataclass
class QueueItem:
    lesson_id: str
    skill_id: str
    priority: int
    reason: str  # 'new' | 'weak_spot' | 'spaced_repeat'


def build_queue(
    skill_states: List[SkillState],
    locks: List[LessonLock],
    all_lessons: List[dict],  # [{lesson_id, skill_id, sort_order}]
    exam_date: datetime,
) -> List[QueueItem]:
    """
    Returns ordered list of unlocked lessons the user should do next.
    Priority rules:
      1. Weak spots (low mastery, not locked) — highest priority
      2. New lessons (no skill state yet) — ordered by curriculum sequence
      3. Spaced repeats (mastered but due for review)
    Lessons approaching exam date get priority boosted.
    """
    now = datetime.now(timezone.utc)
    days_to_exam = max((exam_date - now).days, 1)
    exam_urgency = max(1.0, 30 / days_to_exam)

    locked_ids = {l.lesson_id for l in locks if l.locked_until > now}

    state_map = {s.skill_id: s for s in skill_states}
    queue: List[QueueItem] = []

    for lesson in all_lessons:
        lid = lesson["lesson_id"]
        sid = lesson["skill_id"]

        if lid in locked_ids:
            continue

        state = state_map.get(sid)

        if state is None:
            priority = int(50 * exam_urgency)
            queue.append(QueueItem(lid, sid, priority, "new"))

        elif not is_mastered(state):
            gap = 0.95 - state.mastery_probability
            priority = int(gap * 100 * exam_urgency)
            queue.append(QueueItem(lid, sid, priority, "weak_spot"))

        else:
            priority = int(10 * exam_urgency)
            queue.append(QueueItem(lid, sid, priority, "spaced_repeat"))

    queue.sort(key=lambda q: q.priority, reverse=True)
    return queue
