---
title: "Capacitive moisture sensor detective work: the 3.3 V trap, aloe vera acetone, and heat-activated chips"
date: 2026-12-14
kind: article
summary: "Two days of troubleshooting cheap capacitive soil moisture sensors: a 3.3 V regulator trap, cosmetic nail-polish remover full of glycerin, four boards that only worked under a hairdryer, and walking away from sunk cost."
cover: /images/blog/suiz-capacitive-moisture-sensor-detective/cover.jpg
tags: [suiz, hardware, sensors]
---

> **Suİz Hardware Log · Part 5/5** — Previous: [Flow Sensor Calibration](/blog/suiz-flow-sensor-calibration/)

The day after taming the flow sensor noise, December 11 was supposed to be the easy part: plug our **6 v2.0 (HW-390)** capacitive soil moisture sensors into the UNO Q and read an analog pin. How hard could one analog pin be?

Two days later, we were standing over the workbench with a hairdryer in one hand and reading the ingredients label on a bottle of nail-polish remover in the other.

## Act 1: The 3.3 V trap and a textbook capacitor discharge

Following our original plan, we powered the sensors from the UNO Q's **`3.3 V`** pin and read them on the 12-bit ADC (`A0`, `0–4095`).

Sensor 1 stayed flatlined whether in air or dunked in water: `46, 47, 48, 50, 51, 52, 54`. Sensor 2, sitting untouched in open air, jumped to `2200` and then glided smoothly down toward zero like a textbook exponential curve: `2200 → 2014 → 1856 → 1725 → ... → 59`.

![Actual 55-sample RC discharge curve captured on A0 from an HW-390 sensor powered at 3.3 V](/images/blog/suiz-capacitive-moisture-sensor-detective/rc-discharge.svg)

A curve that smooth in open air isn't soil moisture — it's an **RC capacitor discharging**.

The culprit was the tiny 3-pin **`662K` (3.3 V LDO)** voltage regulator on the sensor board. Feeding `3.3 V` into a `3.3 V` LDO leaves only `~2.9 V` after dropout, which stalls the onboard 555 timer oscillator. The smooth curve we were watching was simply the output capacitor bleeding down with nothing driving it.

## Act 2: Powering at 5 V splits the world in two

The moment we switched supply power to **`5 V`**, our six boards split cleanly into two camps:

- **The 2 untouched (uncoated) sensors** worked beautifully:
  - **U1:** **`2.20 V`** in air → **`1.20 V`** in water
  - **U2:** **`1.74 V`** in air → **`0.40 V`** in water
  *(Both stayed `≤ 2.20 V`, completely safe for the UNO Q's 3.3 V analog inputs `A0–A3`.)*
- **The 4 sensors whose top electronics had been coated with clear nail polish** sat dead at **`0 V`** — even though probing the `662K` regulator showed a healthy **`5.0 V`** in and **`3.3 V`** out!

*(Side note: touching the JST–jumper splice briefly showed `~1 V`, momentarily fooling us into suspecting a loose wire before we realized our fingers were just coupling body capacitance through the gap.)*

## Act 3: Aloe vera acetone and hairdryer resurrection

On December 12 we spent hours trying to clean the clear nail polish off those four boards. First we wiped them with household **cosmetic nail-polish remover (acetone)**: 2 boards stayed at `0 V`, 2 gave `0.10 V`. Heavy rinsing briefly revived three of them, only for their output voltage to sag back down.

Then we flipped the bottle over and read the **ingredients list**:
> *Aqua (water), glycerin, propylene glycol, perfume, panthenol, tocopheryl acetate, benzophenone-4, triethanolamine, aloe barbadensis leaf extract…*

We had essentially moisturized a high-impedance 555 oscillator with non-evaporating, hygroscopic skincare ingredients.

Next we rinsed the boards with cologne and dried them with a **hairdryer**. Miraculously, **all four sensors sprang back to life!** Then, a few minutes later as they cooled down to room temperature, **all four dropped straight back to `0 V`** — while the `662K` regulator was still happily outputting `3.3 V`.

Two physical mechanisms fit that behavior:
1. **Thermal threshold (the cheap bipolar `NE555` trap):** Many cheap HW-390 clones put a bipolar `NE555` (rated for `≥ 4.5 V`) behind a `3.3 V` LDO. At room temperature it stalls at `3.3 V`; warmed by a hairdryer (lowering transistor `V_BE`), it starts oscillating — and locks up again the moment it cools.
2. **Trapped moisture/residue under the 8-pin IC:** Cologne still contains ~20% water and fragrance oils; heat drives them off temporarily, and cooling lets leakage choke the oscillator again.

![Capacitive soil moisture sensor waterproofing map: never coat upper SMD electronics; seal only the PCB cut edges below the white line](/images/blog/suiz-capacitive-moisture-sensor-detective/sensor-anatomy.svg)

## Act 4: Refusing the sunk-cost trap

After hours of scrubbing and hairdrying, it's tempting to salvage whatever flickers back to life. Between December 12 and 14 we drew a firm engineering line instead:

1. **All 4 unstable boards were permanently retired:** Even if coaxed back temporarily, a sensor that can randomly fall to `0 V` has no place inside a single-planting, non-repeatable A/B experiment.
2. **The 2 working v2.0 boards were set aside too (`Dec 14`):** Mixing v2.0 sensors in one bed with newly ordered v1.2 sensors in the other could introduce systematic hardware bias between beds. Both healthy v2.0 boards became bench spares.
3. **Clean slate:** On the night of `Dec 12`, we ordered **8 v1.2 capacitive moisture sensors** from the last in-stock vendor in Türkiye (delivery `~Dec 17`). All four experiment channels will use **4 identical v1.2 boards** selected from that batch — with zero coating on the upper SMD electronics, sealing only the fiberglass cut edges below the white line.
4. **Paying the schedule cost honestly:** Code/hardware freeze moved to `Dec 20`, and the E5 A/B window adjusted from 20 days to **16 days** (`Dec 21 – Jan 5`) with water budgets scaled proportionally to `34 / 27 / 21 mm`, keeping `Jan 6` harvest and `Jan 15` publication intact.

## What we took away

> **1.** Power capacitive moisture sensors that carry a `662K` (`3.3 V` LDO) from **`5 V`**, not `3.3 V` (their analog output stays `≤ 2.20 V`, safe for 3.3 V ADCs).
> **2.** Never clean electronics with cosmetic nail-polish remover — aloe vera and glycerin are great for skin and fatal for high-impedance oscillators.
> **3.** Leave upper SMD electronics bare; seal only the PCB cut edges below the white silkscreen line.
> **4.** Never let sunk effort push an unreliable sensor into an unrepeatable experiment; scientific integrity beats saving a few hours.

---

## For the curious: technical details and raw measurements

### Raw 12-bit ADC logs at 3.3 V (`A0`, `0–4095`, 11 Dec)
- **Sensor 1 (dead in air & water):** `46, 47, 48, 50, 51, 52, 54`
- **Sensor 2 (open-air RC discharge, 55 consecutive samples):**
```text
2200 → 2014 → 1856 → 1725 → 1606 → 1497 → 1399 → 1313 → 1228 → 1150 →
1082 → 1016 →  955 →  893 →  840 →  788 →  738 →  692 →  648 →  602 →
 562 →  526 →  488 →  451 →  422 →  389 →  355 →  330 →  306 →  281 →
 260 →  234 →  213 →  195 →  180 →  163 →  149 →  137 →  122 →  112 →
 104 →   95 →   89 →   84 →   80 →   77 →   73 →   72 →   70 →   66 →
  64 →   63 →   61 →   60 →   59
```

### 5 V supply comparison (6× HW-390 v2.0, Robocombo)

| Group | Qty | `662K` Out | Air | Water | Decision |
| --- | --- | --- | --- | --- | --- |
| Healthy `U1` (uncoated) | 1 | `3.3 V` | `2.20 V` | `1.20 V` | Bench spare (excluded from A/B) |
| Healthy `U2` (uncoated) | 1 | `3.3 V` | `1.74 V` | `0.40 V` | Bench spare (excluded from A/B) |
| Coated + cleaned | 4 | `3.3 V` (`5.0 V` in) | `0 V` (transient when heated) | — | Permanently retired |

### Replacement order and updated schedule
- **Order (night of `12 Dec`):** `8× v1.2` capacitive soil moisture sensors (ETA `~17 Dec`) → `4` identical experiment channels + `4` spares.
- **Code / hardware freeze:** `20 Dec 2026`.
- **E5 A/B experiment:** `16 days` (`21 Dec – 5 Jan`), water budget scaled to `34 / 27 / 21 mm`.
- **Harvest & publication:** `6 Jan` harvest, `15 Jan` publication (unchanged).

> **Suİz Hardware Log Series:** [1. Plan vs. Balcony](/blog/suiz-plan-vs-balcony-reality/) → [2. UNO Q Bring-up & Bridge](/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → [3. Bench Testing & EMI](/blog/suiz-bench-testing-mosfet-emi-float-switch/) → [4. Flow Sensor Calibration](/blog/suiz-flow-sensor-calibration/) → **5. Moisture Sensor Detective**
