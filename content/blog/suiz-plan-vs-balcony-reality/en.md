---
title: "Plan on paper vs. real balcony: where design meets reality"
date: 2026-11-29
kind: article
summary: "We planned around 60×40 cm Euro crates and came home with 47×36 cm local ones; 30 L of soil collapsed when wet, and no drainage trays existed. Here is how we adapted without bending scientific honesty."
cover: /images/blog/suiz-plan-vs-balcony-reality/cover.jpg
tags: [suiz, hardware, experiment-design]
---

> **Suİz Hardware Log · Part 1/5** — Next: [Bringing up the Arduino UNO Q from scratch](/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/)

When we finished designing the [Suİz](/blog/two-ideas-one-accepted/) experiment on paper, everything looked textbook-clean: two `60 × 40 cm` Euro crates, matching drainage trays underneath, non-woven geotextile liners, a tidy `15 cm` of soil…

Then on November 28 we went shopping. The local hardware store, our balcony, and wet potting soil had clearly never read our PDF.

## The crate shrank, but the architecture saved us

Our plan assumed a `60 × 40 cm` (`0.24 m²`) crate. The two identical plastic crates we actually found locally (Crate 1 Özçiçek, Crate 2 Can Ticaret) measured **`47 × 36 cm`** inside and `25 cm` deep — giving a real bed area of **`≈ 0.17 m²`**.

If we had hardcoded milliliters everywhere, half the project would have needed recalculating. Because the decision layer was designed in **millimeters (`mm`)** from day one (`1 mm = 1 L/m²`), we only had to update one area constant: `1 mm` of irrigation became **`170 mL`** instead of `240 mL`.

The real lesson was simple: in an A/B experiment, matching the paper spec matters far less than making sure **both beds are strictly identical**. That day we retired the word "pot" across all docs and diagrams and standardized on **"crate"**. For reservoirs, we bought two identical **`12 L`** opaque lidded buckets — blocking sunlight (algae), mosquitoes, and stray rainwater.

## 30 liters of soil vs. gravity and water

On November 29 we moved to planting. Our target root-zone depth was at least `12 cm` (ideally `≈ 15 cm`), because the lower moisture sensor sits at **`10 cm`** and must stay above the 2–3 cm saturated layer at the bottom. We deliberately skipped gravel or foam at the base — contrary to gardening folklore, those layers push the perched water table *up* toward the sensor and distort readings.

We filled each crate with **`30 L`** of soil and pre-wet it with **`4000 mL`** of water. The soil immediately slumped down to **`9–10 cm`** — far too shallow for a 10 cm sensor.

So we added **`+20 L`** more of the exact same soil per crate (reaching **`50 L/crate`**, split evenly from `60 L + 40 L` bags) and mixed in another **`2400 mL`** of water. After two hours of drainage, the ruler settled at an exact **`16 cm`** in both crates.

![16 cm soil profile cross-section and plan versus balcony reality summary](/images/blog/suiz-plan-vs-balcony-reality/crate-profile.svg)

By `17:00` that afternoon, both crates had received **`6400 mL`** (`≈ 38 mm`) of pre-wetting water. We sowed arugula seeds in 4 neat rows and followed up with **`170 mL`** (`≈ 1 mm`) of starter water per crate using a measuring cup borrowed from our teammate Aysima.

## Missing materials and honest boundaries

Not every catalog item exists down the street. We made four deliberate trade-offs:

- **Woven PP fabric instead of geotextile felt:** The planned `100–150 g/m²` non-woven geotextile wasn't available. We swapped in **black woven polypropylene (PP) ground cover**, which holds soil back while letting water drain freely (we specifically avoided plain plastic sheeting because it traps water).
- **Spacer blocks instead of drainage trays:** No tray fit both crates. We raised the crates on **wooden spacer blocks** on the table so their bottoms wouldn't sit in standing water. The trade-off: drained water (`D`) cannot be measured. Instead of guessing or faking it, we recorded *"D unmeasured"* openly in the project's reporting limits.
- **Greenhouse film against Adana rain:** November–February is rainy season in Adana. Unmeasured rainfall (`P`) would invalidate an A/B test overnight, so we covered both crates under a single **semi-transparent greenhouse film** with open ventilated sides.
- **Seed-count honesty:** Because the seeds were broadcast along rows rather than counted individually, germination rate will be reported as approximate, and before the A/B run begins we will **thin both crates** to an equal number of seedlings spaced `≈ 4 cm` apart.

## What we took away

> **1.** Design control units independently of container size (`mm` instead of `mL`) so a different crate is a one-line constant change.
> **2.** Never measure soil depth dry; `30 L` of fluffy soil can collapse to `9–10 cm` the moment you wet it.
> **3.** Never paper over what you couldn't measure (`D` drainage, exact seed count) — stating your experimental bounds beats fake precision every time.

---

## For the curious: technical details and records

### Plan vs. real balcony comparison

| Parameter | Paper plan | Real balcony setup | Impact |
| --- | --- | --- | --- |
| Crate inner size | `60 × 40 cm` (`0.24 m²`) | `47 × 36 cm`, depth `25 cm` (`≈ 0.17 m²`) | `1 mm` dose shifts `240 mL → 170 mL` |
| Soil volume / crate | `30 L` | `50 L` (split evenly from `60 L + 40 L` bags) | Net `16 cm` depth after 2 h drainage |
| Water reservoirs | Lidded tanks | `2 × 12 L` identical opaque lidded buckets | Blocks algae, mosquitoes, and rain |
| Bottom liner | `100–150 g/m²` geotextile felt | Black woven PP ground cover | Retains soil, passes water |
| Drainage | Catchment tray (measured `D`) | Table spacer blocks (free drainage) | `D` unmeasured; documented as a limit |
| Rain shelter | — | Ventilated semi-transparent greenhouse film | Eliminates unmeasured rainfall (`P`) |

### Sowing and schedule log
- **Sowing time:** `29 Nov 2026, 17:00` — Arugula seeds broadcast in 4 rows.
- **Pre-wetting total:** `4000 mL` (initial `30 L`) + `2400 mL` (added `20 L`) = **`6400 mL` (`≈ 38 mm`) / crate**.
- **Post-sowing water:** **`170 mL` (`≈ 1 mm`) / crate**.
- **Schedule updates:** On `23 Nov` we simplified from two cycles to a single planting; following the `14 Dec` sensor replacement, the A/B window scaled from 20 days to **16 days** (`21 Dec – 5 Jan`) with water budgets scaled proportionally to **`34 / 27 / 21 mm`** (`6 Jan` harvest and `15 Jan` publication unchanged).

> **Suİz Hardware Log Series:** **1. Plan vs. Balcony** → [2. UNO Q Bring-up & Bridge](/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → [3. Bench Testing & EMI](/blog/suiz-bench-testing-mosfet-emi-float-switch/) → [4. Flow Sensor Calibration](/blog/suiz-flow-sensor-calibration/) → [5. Moisture Sensor Detective](/blog/suiz-capacitive-moisture-sensor-detective/)
