# RouteWeave

[Launch the simulation](https://ashokr9.github.io/routeweave/) · [Compare fallback plans](https://ashokr9.github.io/routeweave/rehearsal.html)

A browser-based planner for testing venue access when a proposed intervention falls through. This is a fictional rehearsal, developed with AI assistance.

Open index.html in a current browser. No installation, network, account or API key is required. Run node test.js to exercise the search engine.

Try Studio with both lifts unavailable and a 20-minute limit. Start at AED 320 and compare the AED 640 fallback. Reject the ground annex. Print the revised work orders for review. Reset clears the exclusions.

## How it works

A symbolic planning agent enumerates intervention subsets and runs uniform-cost search over (location, session visited) states for each requirement set. It maximizes the number of feasible profiles, minimizes spend, then minimizes combined journey time. A veto removes an action from subsequent searches. A separate full-coverage calculation explains budget gaps.

## Scope

All times, costs and venue links are fictional. Each action removes one modeled barrier. No personal data, analytics, persistence, external integrations or generative model. The three profiles are test cases, not population estimates. This prototype omits capacity, setup time, real-time feeds, return trips to the entrance and interactions between changes. Never use for emergency routing or as accessibility certification. Staff must verify all changes and routes.

Edit edges in agent.js to prototype other directed links. Each row holds origin, destination, minutes, barrier, action, responsible team and AED cost. Zero cost denotes a fixed link. Keep the graph small because subset enumeration is exponential and uses 32-bit masks.

## Context

[Dubai Municipality](https://www.dm.gov.ae/jumeirah-beach-2-earns-gold-accessibility-certification/) describes multiple connected accessibility features at a local destination. [AccessNow](https://accessnow.com/verified/events/) provides event assessments. RouteWeave explores what happens when a previously available link fails. No partnership or field validation is implied.

## Contingency rehearsal
Open rehearsal.html for the one-change failure test. Run node benchmark.js to cross-check the planner with independent path enumeration. Each failure disables a proposed intervention without refund or replacement. Only the original modeled barrier returns. The separately priced alternative keeps all remaining interventions ready. Reports are local simulation records, never staff approvals.

## Incident desk
Use the offline controlled-English input, for example “Both lifts offline. Studio. AED 640. 20 minutes.” Try rejecting the annex. The planner uses symbolic search and an independent journey enumerator, with no hosted AI service. Download a local decision record to inspect assumptions. A single failure disables one action without replacement or refund. The resilient proposal assumes all interventions can coexist. No staff are dispatched. No personal data is required.

## Live drill
[Run the five-step demonstration](https://ashokr9.github.io/routeweave/drill.html). The annex failure in steps 2 and 5 is identical. Step 3 replans from scratch before spending. Step 4 resets the venue and increases the budget to prepare a second option in advance. Select a different loss to challenge the plan. Approval starts a simulation, and changing conditions cancel the pending sequence. No messages are sent or money spent.
