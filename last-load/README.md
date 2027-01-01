# Last Load

[Open dispatch](https://ashokr9.github.io/routeweave/last-load/)

At 18:00 an exhibition has two hours left to clear the hall. Which whole lots can two vans deliver and whose deadline is worth renegotiating?

Open index.html directly. No account, model key, network requests from the app, or installation. All examples are fictional. This prototype uses symbolic planning, not a hosted language model. Developed with AI assistance.

## Try the decision loop

Decline the first request. Simulate the second recipient agreeing. Turn off Van 2. Check the changed manifest, approve a simulated run, then edit the delay to cancel the run. Export a JSON record for review. No dispatches or messages leave the device.

## Model

All lots are ready at shift start, with fixed round-trip durations including the return to the hall. Each accepted lot can be skipped or assigned once to a suitable van. With a common release time and deadlines only, swapping any adjacent inverted deadlines preserves feasibility. Searching assignments in deadline order therefore covers an optimal schedule. Maximize kg, then trip count, then minimize finish time. A separate pass checks time, capacity, acceptance, duplicates and mass.

To find a useful request, re-solve with one deadline extended by 10, 20 or 30 minutes, no later than shift end. Choose the highest gain, preferring a smaller extension on ties. A refusal excludes that recipient until reset. A changed shift cancels simulated dispatch and starts a fresh proposal. No actual trips are tracked.

## Reproduce

Run node test.js. The independent oracle enumerates trip sequences without relying on deadline order. Across 480 combinations of fleet, delay, shift end and acceptance, the planner matched the maximum weight in every case and exceeded the heaviest-first baseline in 182. These cases reuse the same seven lots. Baseline takes heaviest eligible lots first, with the earliest available suitable van and van number as tiebreaker.

## Scope

No real customer or diversion claims. Confirm ownership, recipient consent, vehicle dimensions, handling, conditions, staffing and travel times before a pilot. The simulation assumes no shared dock bottleneck.

[DWTC industry context](https://dwtc.com/en/industry-insights/from-waste-to-net-zero-dubais-events-strive-to-go-green/) · [Event Cycle](https://www.eventcycle.org/whatwedo)
