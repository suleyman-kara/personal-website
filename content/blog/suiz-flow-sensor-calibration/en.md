---
title: "Trusting the datasheet would have flooded the plants: our flow sensor saga"
date: 2026-12-10
kind: article
summary: "We sat down for a twenty-minute measuring-cup test; the hose leaked, the Arduino sulked, and for a while we accidentally tuned into the 50 Hz power grid. (Technical details at the bottom.)"
cover: /images/blog/suiz-flow-sensor-calibration/cover.jpg
tags: [suiz, arduino, hardware]
---

> **Suİz Hardware Log · Part 4/5** — Previous: [Bench Testing & EMI](/blog/suiz-bench-testing-mosfet-emi-float-switch/) · Next: [Moisture Sensor Detective](/blog/suiz-capacitive-moisture-sensor-detective/)

When we sat down with the [Suİz](/blog/two-ideas-one-accepted/) prototype, the plan was completely innocent: pump water from a bucket into a measuring cup, count how many ticks the flow sensor reports, divide one number by the other, call it a day. Twenty minutes, tops.

In hardware, saying "twenty minutes, tops" is basically daring the universe to clear your schedule.

## Act 1: Keeping the water inside the hose

Before we even touched electronics, physics stepped in. A silicone hose that had stretched slightly from earlier tests refused to grip the narrower check valve. A zip tie didn't impress it either. Wrapping the check valve inlet with a few turns of Teflon tape finally stopped the desk from turning into a pond.

Water was now staying inside the tube. Time to measure.

## Act 2: The Arduino with stage fright

During dry tests, the Arduino UNO Q ran for hours without a single hiccup. The moment we dropped the pump into the bucket and turned it on, the USB connection dropped. Tried again — dropped again. It was like the board had developed a sudden fear of water.

Turns out the tiny brushed DC pump sharing our breadboard power rail was shouting its electrical noise straight into the UNO Q's ear. Dropping a capacitor on the power rail and a flyback diode across the pump terminals told it to use its indoor voice, and the disconnects vanished immediately.

## Act 3: Accidentally listening to the power grid

We finally got our first full run. Half a liter in the cup, sensible time, everything looked great. Then we glanced at the screen: **over 107,000 pulses**.

Every guide online says this sensor gives roughly 3,000 pulses for half a liter. Ours was reporting 35–40 times that. Either our little pump had quietly broken the sound barrier, or someone was lying.

The clue showed up when we turned the pump off. Zero water moving, yet the counter kept ticking up by **exactly 25** every half-second, like a metronome.

25 pulses / 0.5 s = **50.0 Hz**. Congratulations: we hadn't built a flow meter, we had built an antenna tuned to the mains power grid.

A closer look at the breadboard revealed one resistor leg barely sitting in its socket. The second we pushed it down, the counter went dead silent.

## Act 4: Playing the flow sensor like a flute

We celebrated too early. Idle was now zero, sure, but the moment the pump started, the sensor went right back to inventing over a thousand pulses a second — some of them just 3 microseconds apart. For a plastic impeller to spin that fast, we'd need rocket fuel, not tap water.

To make sure the sensor wasn't broken, we unplugged the pump completely and blew through the sensor by mouth. 967 pulses, zero noise, zero misses. Both the sensor and the Arduino were perfectly healthy — they just couldn't stand being in the same room as the pump.

The culprit finally showed itself: the voltage-divider resistors we had added to protect the UNO Q left the sensor's HIGH signal sitting only `0.19 V` above the board's "is this a 1 or a 0?" threshold. If the pump sneezed across the table, the Arduino counted a flood.

## The fix: throw away the resistors

We pulled the voltage divider out completely, powered the sensor straight from the UNO Q's `3.3 V` pin, and added a tiny `2 ms` filter in code.

Instantly, we got a rock-steady 12–13 pulses per second. No noise, no ghost ticks. As a bonus, the pump circuit and the UNO Q don't even need to share a ground wire anymore — they live happily in separate worlds.

![Comparison of the noisy 2.50 V voltage-divider signal versus the clean 3.30 V direct-powered square wave](/images/blog/suiz-flow-sensor-calibration/signal-noise.jpg)

## And the punchline

After all that, we finally measured the real numbers with the graduated cylinder. Internet datasheets quote **5880 pulses/L** for this sensor. Our two sensors actually measured **~1900 pulses/L**.

If we had just copied the datasheet number and skipped the measuring cup, Suİz would have cheerfully dumped roughly **3×** the intended water onto the plants and turned the planter into a kiddie pool. A twenty-minute chore took all day, but the plants owe us one.

![Comparison of measured 1× watering versus an overflowing 3× planter from trusting the datasheet](/images/blog/suiz-flow-sensor-calibration/three-times-water.jpg)

---

## For the curious: technical details and numbers

All the circuit, diagnostic, and calibration data behind the story:

### Hardware and initial setup
- **System:** Arduino UNO Q (STM32U585 MCU + Linux MPU), two YF-S401 Hall-effect flow sensors (A and B).
- **Water path:** Mini submersible pump (in bucket) → `4×6 mm` silicone hose → check valve (sealed with Teflon tape) → YF-S401 → `1 L` graduated cylinder.
- **Initial power & signal:** Pump and sensor on a shared `5 V 2 A` adapter + breadboard rail, adapter `GND` tied to UNO Q `GND`. Signal line used a `10 kΩ / 20 kΩ` divider (`D2`, `RISING` interrupt). Combined with the sensor's internal `10 kΩ` pull-up, HIGH topped out at `2.50 V`.

### Debugging summary
1. **USB disconnects:** Brushed DC motor noise and inductive shutoff spikes over shared `GND`. Fixed completely by adding a `1000 µF` electrolytic capacitor on the breadboard power rail and a `1N4007` flyback diode across the pump terminals.
2. **Idle `50.0 Hz` counts:** The `GND` leg of the `20 kΩ` resistor wasn't seated in the breadboard, leaving `D2` floating at high impedance. Seating it dropped idle counts to `0 Hz`.
3. **`~1,370 Hz` noise while pumping:**
   - Separating power alone didn't clear it; a microsecond diagnostic sketch logged `minGapUs = 3 µs` (physically impossible for a mechanical impeller).
   - With the adapter unplugged, blowing through the sensor gave `raw = clean` across `967` pulses (`minGapUs = 5,846–31,027 µs`), confirming both sensor and `D2` interrupt were fine.
   - Moving the pump and adapter `30–40 cm` away cut dry noise by `~500×` (`~1,250/s → ~2–3/s`), but reconnecting the hose and pumping water brought it back.
   - **Root cause:** With HIGH at `2.50 V` and STM32U585 `V_IH ≈ 2.31 V`, only `0.19 V` of noise margin remained.
4. **Final fix:** Removed the divider, wired YF-S401 directly to UNO Q `3.3V` / `GND` / `D2`, and added a `2 ms` (`2000 µs`) ISR filter.
   - HIGH rose to `3.30 V` (`~5×` wider noise margin).
   - Exceeding `3.3 V` on `D2 / D3` became physically impossible.
   - Pumps are driven via opto-isolated `LR7843` MOSFET boards on a separate `5 V` adapter, so no shared `GND` with the UNO Q is required (full galvanic isolation).

### Calibration measurements (direct `3.3 V`, `2 ms` ISR filter, check valve installed)

| Sensor | Run | Volume | Time | `raw` | `clean` | `pulses/L` | Flow (L/min) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **A** | 1 | 500 mL | 75.55 s | 1024 | **1020** | 2040 | 0.397 |
| **A** | 2 | 500 mL | 72.45 s | 951 | **949** | 1898 | 0.414 |
| **A** | 3 | 200 mL | 30.39 s | 400 | **395** | 1975 | 0.395 |
| **A (Avg.)** | — | — | — | — | — | **1971 (±3.5%)** | **0.40** |
| **B** | 1 | 500 mL | 71.03 s | 940 | **936** | 1872 | 0.422 |
| **B** | 2 | 200 mL | 29.52 s | 387 | **384** | 1920 | 0.407 |
| **B (Avg.)** | — | — | — | — | — | **1896 (±1.3%)** | **0.41** |

### Updated Suİz parameters
- **Reality vs. datasheet:** `1971 pulses/L` (A) and `1896 pulses/L` (B) instead of `5880 pulses/L` — roughly a **3×** difference.
- **Minimum flow check:** `0.40–0.41 L/min`, comfortably above the YF-S401's `0.30 L/min` minimum.
- **`1 mm (= 170 mL)` dose:** `~335` pulses (Bed A) / `~322` pulses (Bed B), taking `~25 s` (under half the MCU's `60 s` limit).
- **`50 s` large-dose chunk cap:** `~335 mL` (`≈ 2.0 mm`).
- **MCU daily ceiling (`DAILY_LIMIT`, `≈ 1.5 L`):** Temporary `9000`-pulse cap updated to `~3000` pulses using the measured constants.

> **Suİz Hardware Log Series:** [1. Plan vs. Balcony](/blog/suiz-plan-vs-balcony-reality/) → [2. UNO Q Bring-up & Bridge](/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → [3. Bench Testing & EMI](/blog/suiz-bench-testing-mosfet-emi-float-switch/) → **4. Flow Sensor Calibration** → [5. Moisture Sensor Detective](/blog/suiz-capacitive-moisture-sensor-detective/)
