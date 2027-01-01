# Three consumer checks on Telegraph

A subscriber needs to know whether to request a credit. A passenger wants to know what will return to their card. We used three fictional examples to check whether the reported decisions followed the supplied terms. All three are independent of the private evaluation pool.

[Interactive calculator](https://mrbuho-o.github.io/count-the-outage/) · [Two-minute walkthrough](README.md) · [Mission 15](https://github.com/telegraphprotocol/bounties/issues/203)

On January 1, 2027, client mrbuho-mission15 1.0.0 used the MCP TypeScript SDK 1.29.0, Node 26.15.1 and the official Telegraph MCP stdio server 2.4.5. Each telegraph_ask request used Anjoman escrow on Ethereum Sepolia. Pranisha TG doc (miner 7894) provided all three results. Each request cost 0.01 test USDC, for a total of 0.03 test USDC. No real funds were used. The recorded budget ceilings below exceed or equal the actual charges.

To reproduce the arithmetic offline, follow the checks below. To compare a later live run, use the displayed arguments with a configured client and an approved test budget. Routing and answers can change.

## One interruption

The provider reported 97.5% uptime, a 99.9% target and a missed guarantee. With 36 minutes offline, 1,404 of 1,440 minutes were online. In **One outage**, enter 97.5 and then 99. Both imply a miss. Only the first agrees with the log.

Public input at 15:08:43 UTC

```json
{
  "intent": "SLA_COMPLIANCE_GENERAL",
  "params": {
    "service": "Fictional home internet plan. Confirmed outage from 03:00 to 03:36 UTC on 2026-12-28. No other downtime or exclusions. Contract guarantees 99.9% uptime.",
    "period": "2026-12-28 00:00 UTC to 2026-12-29 00:00 UTC, 1440 minutes"
  },
  "question": "Should this subscriber prepare a service credit request under the uptime guarantee? Report uptime_pct and whether the target was met.",
  "max_budget_usd": 0.05
}
```

## Twelve seconds over the allowance

The response reported 98.9855% uptime against 99%, with compliant set to false. The reports overlap for 24 minutes. Their union spans 74 minutes and the first 60 minutes are outside the contract. The subscriber lost 14 of 1,380 measured minutes. The exact allowance was 13.8 minutes, so the subscriber should check the bill for a credit.

Select **Maintenance**. The built-in example shifts the interruption to 05:00 and uses the same totals. To use the exact log below, replace the example lines with these three and leave the source requirement at one.

```text
router 00:00:00 01:09:00
probe 00:45:00 01:14:00
* 00:00:00 01:00:00
```

The calculator shows 98.985507%. The provider agrees at its four displayed decimals. The optional field checks six decimals, so it flags the precision difference. Counting the first hour as online instead would give 99.027778% and reverse the decision.

Public input at 15:25:43 UTC

```json
{
  "intent": "SLA_COMPLIANCE_GENERAL",
  "question": "Does this home internet plan meet its 99% minimum? Compute uptime_pct and say whether to review the bill for a credit.",
  "params": {
    "service": "Fictional home internet, 99% minimum. Confirmed outages UTC 00:00-01:09 and 00:45-01:14. Either report counts. Count overlaps once. Scheduled maintenance 00:00-01:00 is excluded from both the outage minutes and the contract period. No other downtime.",
    "period": "2026-12-28 00:00 UTC to 2026-12-29 00:00 UTC, end excluded"
  },
  "max_budget_usd": 0.03
}
```

## The fee for a different action

The provider marked the fare refundable and gave a EUR 5 change fee. The accompanying answer gave EUR 68 back. Only the cancellation penalty applies to the EUR 80 fare. The separate EUR 9 booking fee was never part of that fare. Subtracting the change fee would underpay the passenger. The structured response has no cash-return field, so the distinction between the rule and the accompanying calculation matters.

Public input at 15:32:26 UTC

```json
{
  "intent": "FARE_RULE_VERIFY_GENERAL",
  "question": "Is the fare refundable, what is the change fee, and how much cash should the passenger expect after cancellation? Use only these ticket terms.",
  "params": {
    "fare": "Fictional Tern Rail ticket T20. Cancelled unused before departure. The EUR 80 fare is cash refundable less a EUR 12 cancellation penalty. A separate EUR 9 booking fee is never refunded. Changing the travel date instead would cost EUR 5."
  },
  "max_budget_usd": 0.01
}
```

These examples show what happened on three calls to one provider. They do not measure other providers, establish eligibility for a payment or verify any real-world incident. No claim, refund or ticket change was sent.
