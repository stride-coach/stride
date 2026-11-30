---
name: plan-periodization
description: Periodization and load management. Phases, weekly volume progression, recovery weeks, long-run share, intensity distribution, taper. Use when designing or adapting a running plan or judging a request that touches this topic.
---

# Periodization and load management

- Start from what the athlete already holds: the first planned week is close to the average of the last four weeks (within 10%), never above the highest recent week.
- Weekly running time rises by at most 10% per week; above 10% is a warning, above 30% is a strong warning.
- Every third or fourth week is a recovery week at 20-30% less time, without the hardest session.
- Phases: base (aerobic volume, strides), build (threshold and interval work added), specific (race-pace and race-terrain work), taper, race. Short plans compress base and build but keep a taper.
- No single session exceeds 1.1 times the longest run of the last 30 days; 1.3 times is a strong warning. Grow the long run by 10-15 minutes per week at most.
- The long run is at most 35% of weekly running time when the athlete runs four or more times a week.
- About 80% of running time is easy; hard time (threshold, interval, repetition) stays under 25% of the week. At most two quality sessions a week, or one for novices and athletes returning from a break.
- Strength dosage per phase: base carries one `strength_heavy` and one `strength_specific` a week (a trail ultra included); build keeps one of each, heavy on a quality day; specific drops to `strength_specific` only, once a week; the last two weeks before a race are light `strength_specific` or none, and no `strength_heavy` within 10 days of an A race. Recovery weeks keep `strength_specific` only. Mobility stays optional in every phase.
- Taper: the last two weeks before a race of 10 km or more cut volume by 40-60% from the peak while keeping short race-pace touches; no quality in the two days before the race.
- Reference weekly volume: `referenceWeeklyMinutes` in the athlete context is the volume Stride's validator measures the first weekly increase against; size increases and caps from it. `heldWeekly` is only the mean of the last four weeks; when `heldDip` is present it contains a taper, a race or a recovery week and is a dip, not a base.
- Ultra profile (objective race of 60 km or more, unless a pain of 4/10 or more is unresolved): the reference is the highest of the 4-week mean, the last full week outside a taper, race or recovery, and 90% of the proven volume (`provenWeeklyMinutes`), so a post-race trough does not lower it; the long run may reach 60% of weekly running time, and a back-to-back weekend 70% as one block; a long run up to the longest effort of the last 90 days (`longestEffort90d`) is not a spike.
- Two A races close together: when the second race's own preparation (after the first race's recovery, before its taper) is shorter than its step up needs, carry part of that preparation in the first block. Keep the weekly time and long-run duration near what the second race needs and add its terrain (elevation gain, trail, back-to-back long runs) in easy and long sessions, while the first race keeps its specific sessions and full taper. Recovery after the first race stays easy running; the second block restarts quality from there.
- Peak volume must stay achievable from the current level within the available weeks; if the target needs more, lower the ambition and say so instead of overloading.
