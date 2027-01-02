[![Vendor Review • Renewal cost comparison](banner.svg)](https://kenhugdahl-pixel.github.io/renewal-cost-lab/)

# Does switching vendors pay off within the term?

Compare a per-seat renewal with a flat subscription after accounting for license minimums and migration costs.

**[Run the interactive case →](https://kenhugdahl-pixel.github.io/renewal-cost-lab/)** &nbsp; · &nbsp; [Read the model](model.js) &nbsp; · &nbsp; [All six labs](https://github.com/kenhugdahl-pixel)

[![Validate](https://github.com/kenhugdahl-pixel/renewal-cost-lab/actions/workflows/validate.yml/badge.svg)](https://github.com/kenhugdahl-pixel/renewal-cost-lab/actions/workflows/validate.yml) &nbsp; `JavaScript` `No dependencies` `Fictional data`

[![Switching saves $1,440 in this fictional example](preview.jpg)](https://kenhugdahl-pixel.github.io/renewal-cost-lab/)

## Decision brief

A fictional service desk pays $18 per seat per month, billed in packs of 10 with a minimum of 120 seats. A competing offer costs $2,100 per month for up to 150 seats, plus a one-time migration fee. Both offers have the same term.

| Input | Starting case | Comparison |
|---|---|---|
| Required seats | 133 users | 124 users |
| Contract term | 12 months | 12 months |
| Migration fee | $3,600 | $3,600 |
| **Result** | **Switch costs less** | **Renewal costs less** |
| Billed seats | 140 | 130 |
| Renewal | $30,240 | $28,080 |
| Switch | $28,800 | $28,800 |
| Break-even migration fee | $5,040 | $2,880 |

**What changes?** Try 124 and 133 users with the same migration fee. Crossing a pack boundary changes the monthly bill enough to change the decision.

**How much can migration cost?** Subtract the flat subscription for the full term from the renewal total. For 133 users over 12 months, $30,240 minus $25,200 leaves $5,040. Select that fee to see both offers tie. Switching costs less below that fee. At 151 users the flat offer no longer applies, so the model shows “Unquoted” for both the switch and the break-even fee.

**Where the model stops.** The comparison assumes constant headcount, identical service and flat prices in US dollars. It excludes tax, discounting, downtime and any costs outside the migration fee.

## Implementation

```mermaid
flowchart LR
  A[Fixed choices] --> B[Decision rules]
  B --> C[Metrics]
  B --> D[Recommendation]
  C --> E[Local view]
  D --> E
```

Open `index.html` in a browser. The view passes the selected option indexes to a pure function. No server or API key is required.

Run `node verify.cjs` with Node.js 22 or later. It checks 7 expected outcomes plus the break-even fee and output structure for all 48 combinations. [Inspect the tests](verify.cjs).

## Roadmap

[Break-even fee discussion](https://github.com/kenhugdahl-pixel/renewal-cost-lab/issues/1)

- [ ] Allow headcount to change at the start of year two.
- [ ] Show the break-even fee for a negotiated renewal discount.
- [x] Show the break-even migration fee when the flat offer covers demand.

## Version history

**1.0.0 · January 2027** — Interactive model, comparison case and automated checks.

[Security and contribution guidelines](SECURITY.md)
