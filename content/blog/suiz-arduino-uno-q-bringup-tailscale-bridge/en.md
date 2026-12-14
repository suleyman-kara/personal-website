---
title: "Bringing up the Arduino UNO Q from scratch: SSH, Tailscale, and Bridge PoC"
date: 2026-12-07
kind: article
summary: "Unlike classic single-chip Arduinos, the hybrid UNO Q packs both an STM32 MCU and a Linux MPU. Here is how we got it online, shared it safely with a 3-person team, and verified the MCU↔Python bridge."
cover: /images/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/cover.jpg
tags: [suiz, arduino, linux]
---

> **Suİz Hardware Log · Part 2/5** — Previous: [Plan vs. Balcony](/blog/suiz-plan-vs-balcony-reality/) · Next: [Bench testing without frying the board](/blog/suiz-bench-testing-mosfet-emi-float-switch/)

With a classic Arduino, you plug in USB, flash a sketch, and you're done. The **Arduino UNO Q** is a different animal: it puts a real-time **STM32U585 (MCU)** and a full **Linux (MPU)** side by side on the same board. You're not bringing up a microcontroller — you're bringing up two computers sharing one body.

Here is what happened on December 7 and 9 as we brought the board online, opened secure remote access for a three-person team, and tested the bridge between both brains.

## Rule one: USB-C only, zero external wires

On December 7 we resisted the urge to plug in breadboards, 5 V adapters, or sensors. The UNO Q booted on **USB-C alone** so any networking or OS hiccup stayed cleanly separated from hardware wiring.

During App Lab's initial setup, we connected the board to home Wi-Fi, changed the default `arduino` password, and kept the hostname **`berceste`**.

## First wall: `SSH Connection refused`

Wi-Fi worked on the first try. Then we tried SSH over LAN and hit an instant **`Connection refused`**.

Turns out **Network Mode / SSH** ships disabled by default on the UNO Q. Enabling it in App Lab settings opened the door right away. *(There's also a CLI route via `adb shell` over USB-C — noted in the technical section below.)*

## Remote access for three: Tailscale `Share`, not `Invite`

My software teammates Aysima and Hilal aren't sitting next to the board; they need to deploy and test code on real hardware from their own laptops.

We installed **Tailscale** on the board and signed it into a personal Google account, locking down two operational details right away:

1. **Enabled `Disable key expiry`:** So the board doesn't silently drop off the network halfway through an irrigation run.
2. **Used `Share` instead of `Users/Invite`:** Rather than exposing an entire personal tailnet, we shared only the **`berceste`** device. Teammates get straight into the UNO Q, and nothing else on the home network is exposed.

## The two brains shake hands: RouterBridge PoC

After confirming the board's Python runtime (**`CPython 3.13.18`**), we created the **`suiz`** app in App Lab and tested the end-to-end **STM32 MCU ⇄ Python** contract (`Arduino_RouterBridge.h` + `arduino.app_utils`) using dummy constants — still no real sensors attached:

- **MCU → Python (`suiz_reading`):** An 11-field telemetry packet streaming cleanly.
- **Python → MCU (`suiz_heartbeat`):** A pulse every 15 seconds; the MCU blinks the onboard LED on each beat.
- **Python → MCU (`suiz_irrigate`):** Safe dry-run command response with no pump attached: `"OK"`.

![Arduino UNO Q RouterBridge architecture and 60-second HEARTBEAT_LOST timeline](/images/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/bridge-architecture.svg)

Right here we hit a neat **App Lab gotcha**: to verify our safety timeout (the MCU entering safe mode after `60 s` of silence), we clicked **Stop** in App Lab. Turns out Stop halts **the entire app, MCU included** — not just Python! So we verified `suiz_safety("HEARTBEAT_LOST")` properly by keeping the app running and deliberately stopping the heartbeat loop inside Python.

We also picked up a handy bench trick: while flashing standalone hardware test sketches, App Lab's Python side can crash over missing RPC endpoints. Putting a 3-line idle loop in `python/main.py` (`App.run(user_loop=lambda: time.sleep(1))`) kept it quiet and happy.

## Closing two big risk items in one day (Dec 9)

Our software plan carried two hardware-dependent risks:

1. **Are interrupts stable on Zephyr?** The MCU runs on **`arduino:zephyr 1.1.0`**, and we had a fallback note to switch to `1 ms` polling if `attachInterrupt` misbehaved. Testing `RISING` interrupts on `D2/D3` gave crisp, cumulative counts that stopped dead the instant motion stopped. **Risk closed.**
2. **Does DHT22 behave on this core?** On `D12` at `3.3 V`, **`DHT sensor library 1.4.7`** read cleanly (`24.4 °C`, `40.6% RH`, `±0.1` jitter between consecutive reads).

## What we took away

> **1.** Bring up a hybrid board bare over USB-C first; settle networking and RPC before blaming any wire.
> **2.** For remote teammates, `Tailscale Share` + `Disable key expiry` keeps access narrow and uninterrupted.
> **3.** Actually simulate a hung Python process when testing `HEARTBEAT_LOST` — App Lab's Stop button freezes both sides at once.

---

## For the curious: technical details and commands

### Networking, SSH, and Tailscale
- **Hostname:** `berceste` (default `arduino` password changed).
- **Enabling SSH:** Turned on via App Lab Network Mode/SSH settings. *(Alternative over USB-C via `adb shell`: `arduino-app-cli system network-mode enable` or `sudo systemctl enable --now ssh`.)*
- **Tailscale install:**
```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
```
- **Admin settings:** `Disable key expiry` enabled; team access granted via single-device `Share`.

### Runtime and RouterBridge contract
- **MCU core:** `arduino:zephyr 1.1.0` (STM32U585 Cortex-M33).
- **MPU Python:** `CPython 3.13.18` (`/usr/local/bin/python`, `.cache/.venv`), App Lab app: `suiz`.
- **Verified RPC channels:**
  - `suiz_reading` (MCU → Python): 11 fields (`ver, bed, seq, ms, s5, s10, flow, float_ok, pump_on, st5, st10`).
  - `suiz_heartbeat` (Python → MCU): 15 s interval, visual LED confirmation on MCU.
  - `suiz_irrigate` (Python → MCU): Dry-run safe response `"OK"`.
  - `suiz_safety` (MCU → Python): `"HEARTBEAT_LOST"` verified after 60 s of missed heartbeats.
- **Idle Python stub during standalone MCU bench sketches:**
```python
import time
from arduino.app_utils import App

App.run(user_loop=lambda: time.sleep(1))
```

### Core verification results (9 Dec 2026)
- **Interrupts (`D2/D3`):** `attachInterrupt(digitalPinToInterrupt(...), ..., RISING)` stable — `1 ms` polling fallback retired.
- **Ambient sensor (`D12`, `3.3 V`):** `DHT sensor library 1.4.7` reading `T = 24.4 °C`, `RH = 40.6%` (`±0.1` consecutive spread).

> **Suİz Hardware Log Series:** [1. Plan vs. Balcony](/blog/suiz-plan-vs-balcony-reality/) → **2. UNO Q Bring-up & Bridge** → [3. Bench Testing & EMI](/blog/suiz-bench-testing-mosfet-emi-float-switch/) → [4. Flow Sensor Calibration](/blog/suiz-flow-sensor-calibration/) → [5. Moisture Sensor Detective](/blog/suiz-capacitive-moisture-sensor-detective/)
