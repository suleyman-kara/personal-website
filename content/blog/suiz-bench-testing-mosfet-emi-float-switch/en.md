---
title: "Bench testing without frying the board: MOSFETs, a panicking multimeter, and an inverted float switch"
date: 2026-12-07
kind: article
summary: "Before plugging a single signal wire into the Arduino UNO Q, we bench-tested the pumps, MOSFETs, and float switches on their own — and watched a brushed motor convince our multimeter it was seeing 1500 V."
cover: /images/blog/suiz-bench-testing-mosfet-emi-float-switch/cover.jpg
tags: [suiz, hardware, power-electronics]
---

> **Suİz Hardware Log · Part 3/5** — Previous: [UNO Q Bring-up & Bridge](/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) · Next: [Flow Sensor Calibration](/blog/suiz-flow-sensor-calibration/)

Wiring everything into a brand-new microcontroller and flipping the power switch isn't bravery — it's gambling. On December 7 we sat down at the bench with one golden rule: **not a single wire touches the UNO Q's 3.3 V logic pins (`D2/D3`, `D10/D11`, `A0–A3`) today.**

First, the power electronics, pumps, and mechanical switches had to prove themselves alone with a multimeter and a bucket of water.

## Unpowered checks first, then the 5 V adapter

Step one was continuity-checking both **LR7843** opto-isolated MOSFET boards unpowered: no shorts between neighboring pads, clean continuity from screw terminals to solder pads. Because our barrel jack adapter turned out to be male, we snipped the plug, wired it into a screw terminal, and verified and labeled `+5 V` and `GND` with the multimeter.

## The 5 V circuit that made our multimeter scream "1500"

Instead of the planned `1N5819`, we fitted **`1N4007`** axial flyback diodes we already had on hand (silver cathode band on `+`, anode on `LOAD`) so inductive shutoff spikes from the pump could safely recirculate and die out.

Both MOSFET boards passed wet-load testing under a **`3.3 V`** trigger signal: crisp turn-on, instant turn-off, zero noticeable heating over 5–10 seconds.

Then came the funniest moment of the day. With the pump running and the MOSFET LED lit, we probed between `+` and `LOAD` using our budget digital multimeter (`DT830D`). The screen completely lost its mind — even switched to the `1000 V` range, it flashed an absurd **`1500`**.

We obviously hadn't conjured 1,500 volts out of a 5 V bucket. High-frequency electromagnetic interference (EMI) from the brushed DC motor's commutator arcs was scrambling the cheap multimeter's ADC. What felt like a funny bench quirk that day was actually our first field warning that **`1000 µF`** filter capacitors (`C1/C2`) next to the MOSFETs aren't optional — and three days later, that exact same motor noise would ambush our flow sensors.

## Extending pump leads and the 1.5-meter lift test

The mini submersible pumps' stock leads were too short, so we extended them with **`24 AWG`** solid-core hook-up wire, soldered the joints, and sealed them with **heat-shrink tubing**. To keep splices dry, we planned two layers of defense: silicone-sealing the heat-shrink ends and filling the `12 L` buckets only to `5–6 L` so the splice stays above the waterline. Both pumps pushed water cleanly up **`1–1.5 meters`** of head with no drop in output.

## Flipping the float switch to make it Fail-Safe

To keep the pumps from running dry when a bucket empties, we use vertical magnetic float switches — wired with **Fail-Safe logic**:
- Water **present** → switch **closed** (circuit complete),
- Water **empty** — *or wire snapped!* — → switch **open**.

That way even a broken wire makes the system assume *"no water (`TANK_LOW`)"* and lock the pump safely. The switches arrived with the opposite logic, so we carefully popped off the tiny bottom **C-clip**, flipped the float bobber **180°** on the stem, and snapped the clip back on. Continuity beep confirmed both: float UP (water) = beep, float DOWN (empty) = silence.

![Inverted Fail-Safe float switch logic and 1N4007 flyback diode circuit](/images/blog/suiz-bench-testing-mosfet-emi-float-switch/safety-circuits.svg)

## Foreshadowing: that innocent-looking 2.50 V

To wrap up the day, we checked both **YF-S401** flow sensors through a `10 kΩ / 20 kΩ` voltage divider: `0 V` or **`2.50 V`** at rest, averaging **`~1.30 V`** while blowing through them (peaking at `2.50 V` — safe for the UNO Q's 3.3 V inputs).

How that clean-looking `2.50 V` signal turned into `~1,370` ghost pulses per second the moment the brushed pump turned on three days later is the story of [Part 4](/blog/suiz-flow-sensor-calibration/).

## What we took away

> **1.** Bench-test every power module before connecting a single logic pin to your microcontroller.
> **2.** If a brushed DC pump can convince a multimeter it's seeing `1500 V`, a `1000 µF` rail capacitor and `1N4007` flyback diode are mandatory, not nice-to-have.
> **3.** Invert float switches so "water OK" is a closed circuit — that way even a snapped wire fails safely.

---

## For the curious: technical details and bench notes

- **Isolation rule:** UNO Q pins (`D2/D3`, `D10/D11`, `A0–A3`) stayed completely disconnected throughout this phase.
- **MOSFET + Flyback:** Both opto-isolated `LR7843` boards verified under wet pump load with `3.3 V` trigger (no heating over 5–10 s). Used `1N4007` in place of `1N5819` (silver cathode band to `+`, anode to `LOAD`).
- **EMI observation:** `DT830D` multimeter displayed `1500` even on the `1000 V` range across `+` and `LOAD` while the brushed pump ran → confirmed the need for `1000 µF` (`C1/C2`) filter caps beside the MOSFETs.
- **Pump leads & head test:** Extended with `24 AWG` solid-core hook-up wire, soldered and covered with heat-shrink (planned silicone end-seal + `5–6 L` fill in `12 L` buckets to keep splices above water). Both pumps verified at `1–1.5 m` lift.
- **Float switch:** Bottom C-clip removed, bobber flipped `180°`. UP (water) = closed/beep; DOWN (empty or open wire) = open (`TANK_LOW`).
- **YF-S401 initial check (`10 kΩ / 20 kΩ` divider):** `0 V` or `2.50 V` at rest; `~1.30 V` average while blowing (max `2.50 V`).

> **Suİz Hardware Log Series:** [1. Plan vs. Balcony](/blog/suiz-plan-vs-balcony-reality/) → [2. UNO Q Bring-up & Bridge](/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → **3. Bench Testing & EMI** → [4. Flow Sensor Calibration](/blog/suiz-flow-sensor-calibration/) → [5. Moisture Sensor Detective](/blog/suiz-capacitive-moisture-sensor-detective/)
