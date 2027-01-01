# Last Load

**Which phone call could save a collection?**

A dispatch planner for exhibition teams, built for the [Create AI Agents Championship](https://www.dubaichambers.com/en/web/dubai-chamber-of-digital-economy/create-ai-agents) organised by the Dubai Chamber of Digital Economy.

[**Open the live simulation →**](https://ashokr9.github.io/last-load/) · [Planning engine](engine.js) · [Reproduce the benchmark](test.js)

![Two vans scheduled to collect six lots weighing 1,080 kg in a simulated two-hour shift](dispatch-preview.png)

## Try it in one minute

Two vans have until 20:00 to clear six accepted lots. Taking the heaviest loads first fits **690 kg**. Last Load fits **930 kg**, but the chairs are still in the hall.

| In the dispatch desk | What changes |
| --- | --- |
| Select **Decline** | The art studio cannot extend its deadline. The planner tries the youth club instead. |
| Select **Simulate agreement** | A 30-minute extension makes room for the chairs. The plan now covers **1,080 kg**. |
| Uncheck **Van 2** | The remaining van can fit **570 kg**. The manifest explains which lots were left out. |
| Select **Approve simulated dispatch** | Watch the trips finish. Change the delay to cancel the simulation and replan. |

These are planned weights from a fictional shift. No vehicles move, no recipients are contacted and no waste diversion is claimed.

## How it works

1. **Schedule.** Assign each accepted lot to one suitable van or leave it out. Maximise kilograms, then trip count, then prefer the earliest finish.
2. **Challenge the schedule.** Try extending one deadline by 10, 20 or 30 minutes within the shift. Recommend the smallest change among those with the largest gain.
3. **Respect the answer.** A refusal excludes that recipient from further requests until reset. An agreement changes the deadline and triggers a new search.
4. **Verify.** Check load limits, time windows, acceptance, duplicate trips and total weight. Export the decision history as JSON for local review.

## Evidence

Run `node test.js` from the project folder. No dependencies are required.

| Synthetic benchmark | Result |
| --- | ---: |
| Cases matching the maximum weight from independent trip enumeration | 480 / 480 |
| More weight scheduled than heaviest-first | 182 |
| Equal weight | 298 |
| Less weight | 0 |

The test varies available vans, start delay, shift end and acceptance across one seven-lot inventory. The baseline selects the heaviest eligible lot and the earliest available suitable van. These tests establish behaviour on the model. Field performance remains unmeasured.

## Assumptions and privacy

All lots are ready at opening. Each fixed-duration trip returns to the hall. With a shared release time, ordering a van’s trips by earliest deadline preserves feasibility. A real dispatcher must check dimensions, ownership, condition, loading space, staffing and travel times.

Open `index.html` locally for offline use. The app uses symbolic planning in JavaScript. It has no analytics, sign-in, API keys or hosted language model. Developed with AI assistance.

[Dubai World Trade Centre on event waste](https://dwtc.com/en/industry-insights/from-waste-to-net-zero-dubais-events-strive-to-go-green/) · [Event Cycle on material reuse](https://www.eventcycle.org/whatwedo)
