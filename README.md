# Count the outage

[Try the interactive check](https://mrbuho-o.github.io/count-the-outage/) · [Consumer Automation, Mission 15](https://github.com/telegraphprotocol/bounties/issues/203) · Evaluation Pool Material

A home internet customer has two questions. Does the recorded downtime cross the contract threshold? Does a reported uptime figure agree with the log? The calculator answers both before the customer spends time gathering evidence for a claim.

## Mission 15 update

The first submission on January 1 covered one item. By 18:00 UTC on January 1, 2027, Anjoman showed 120 distinct items submitted for review. Review and prize decisions are pending.

[Read three live Telegraph checks](EVIDENCE.md) or [try four travel and shopping examples](https://mrbuho-o.github.io/count-the-outage/checks.html). These public examples are separate from the private submissions.

## A two-minute walkthrough

1. Open **One outage**. A 36-minute interruption leaves 1,404 of 1,440 minutes online. That is 97.5%, below the 99.9% target. Type 97.5 in the provider field, then try 99. The second answer still points to a missed target, but it misstates the uptime.
2. Select **Duplicate reports**. Two entries come from one router. Only ten minutes have a second source. With a 99% goal the result passes. Inspect the counted interval, then change the source requirement from two to one.
3. Select **Maintenance**. The first hour is outside the clock. Fourteen minutes down in 23 hours misses 99%. Count the planned hour as online instead. The same 14 minutes now fall within the allowance.
4. Select **Rounding trap**. Change the end from 12:01:27 to 12:01:26. Both results round to 99.90% at two decimal places. Only the shorter outage meets the exact target. Reverse the start and end to see the calculator withhold its decision.

## Check the implementation

Open index.html locally in a modern browser. No installation, account, wallet or API is needed. The page makes no network requests. Times use a single UTC day, one-second resolution and half-open intervals. Distinct sources vote once per interval. A maintenance override applies before the outage threshold. The comparison uses integer arithmetic before rounding.

Run `node check.cjs` beside index.html. Tested with Node 26.15.1. The script runs the page's actual calculation against a separate second-by-second model. It checks all four examples, policy and boundary changes, five invalid inputs and 600 seeded comparisons, each repeated in reverse input order. The random intervals cover the first and last two minutes of a day. This checks the calculation, not the completeness or independence of a customer's records.

## What this demonstrates

The [canonical intent](https://devnode.telegraphprotocol.com/engine/v1/intents/SLA_COMPLIANCE_GENERAL) takes a service and period. Its scored response field is `uptime_pct`. A verdict alone can agree even when the percentage is wrong. The optional field checks the reported number to six decimals. A mismatch calls for review, especially when the source reports fewer decimals.

All four examples are original, fictional and separate from the private pool. This is a local reference check. It makes no claim about live provider performance, prize eligibility or money owed. It never files a claim. This repository contains no pool records, credentials or customer data. Original code and examples by mrbuho-O. No third-party runtime dependencies.
