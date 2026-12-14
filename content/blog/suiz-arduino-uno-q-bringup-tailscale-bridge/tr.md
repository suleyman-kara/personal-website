---
title: "Arduino UNO Q'yu sıfırdan ayağa kaldırmak: SSH, Tailscale ve Bridge PoC"
date: 2026-12-07
kind: article
summary: "Tek çipli alışıldık Arduino'lardan farklı olarak hem STM32 hem Linux taşıyan hibrit UNO Q'yu ağa alma, 3 kişilik uzak ekibe güvenli erişim açma ve ilk MCU↔Python el sıkışması."
cover: /images/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/cover.jpg
tags: [suiz, arduino, linux]
---

> **Suİz Donanım Günlüğü · Bölüm 2/5** — Önceki: [Plan vs. Balkon](/tr/blog/suiz-plan-vs-balcony-reality/) · Sonraki: [Kartı yakmadan tezgâh testi](/tr/blog/suiz-bench-testing-mosfet-emi-float-switch/)

Alışıldık Arduino'ları USB'ye takarsın, kodu atarsın, biter. **Arduino UNO Q** öyle değil: aynı kartın üzerinde gerçek zamanlı çalışan bir **STM32U585 (MCU)** ve tam teşekküllü bir **Linux (MPU)** yan yana yaşıyor. Yani aslında bir kart değil, tek gövdede iki bilgisayar ayağa kaldırıyoruz.

7 ve 9 Aralık'ta bu hibrit kartı sıfırdan ağa alıp 3 kişilik ekibe açarken yaşadıklarımız — ve App Lab'de karşılaştığımız küçük ama öğretici sürprizler.

## İlk kural: Kablo takmadan önce sadece USB-C

7 Aralık'ta ilk iş, breadboard'a, 5 V adaptöre ve sensörlere **el sürmeden** UNO Q'yu yalnızca **USB-C** ile açmak oldu. Güç veya ağ sorunlarını donanım arızasından ayırmanın en temiz yolu, kartı önce çırılçıplak tanımak.

App Lab ilk kurulumunda kartı ev Wi-Fi'ına bağladık, varsayılan `arduino` şifresini değiştirdik ve kartın adını **`berceste`** olarak bıraktık.

## İlk duvar: `SSH Connection refused`

Kart Wi-Fi'a bağlandı, güzel. Hemen yerel ağdan SSH atmayı denedik: **`Connection refused`**.

Sebebi basitti: UNO Q'da **Network Mode / SSH** varsayılan olarak kapalı geliyor. App Lab ayarlarından Network Mode/SSH'ı açınca kapı anında açıldı. *(İhtiyaç olursa USB-C bağlıyken `adb shell` üzerinden komut satırıyla da açılabiliyor — detayları aşağıya bıraktım.)*

## 3 kişilik uzak ekip için Tailscale: "Invite" değil "Share"

Yazılım tarafındaki ekip arkadaşlarım Aysima ve Hilal kartın yanında değil; kendi bilgisayarlarından gerçek karta bağlanıp kod ve test atmaları gerekiyor.

Karta **Tailscale** kurduk ve kişisel Google hesabıyla ayağa kaldırdık. Burada ileride başımızı ağrıtacak iki detayı en baştan kapattık:

1. **`Disable key expiry` açıldı:** Deneyin tam ortasında anahtar süresi dolup kartla bağımız kopmasın diye.
2. **`Users/Invite` yerine `Share` kullanıldı:** Kişisel hesapta tüm ağı açmak yerine yalnızca **`berceste`** cihazını paylaştık. Böylece ekip arkadaşları doğrudan karta ulaşabildi, evdeki diğer cihazlar güvende kaldı.

## İki beynin el sıkışması: RouterBridge PoC

Karttaki Python ortamının **`CPython 3.13.18`** olduğunu doğruladıktan sonra App Lab içinde **`suiz`** uygulamasını oluşturduk. Sensör bağlamadan, sahte sabit sayılarla **STM32 MCU ⇄ Python** sözleşmesini (`Arduino_RouterBridge.h` + `arduino.app_utils`) uçtan uca test ettik:

- **MCU → Python (`suiz_reading`):** 11 alanlı telemetri paketi akmaya başladı.
- **Python → MCU (`suiz_heartbeat`):** 15 saniyede bir nabız sinyali; MCU nabzı aldıkça kart üzerindeki LED'i yakıyor.
- **Python → MCU (`suiz_irrigate`):** Pompa bağlı değilken güvenli komut yanıtı: `"OK"`.

![Arduino UNO Q RouterBridge mimarisi ve 60 saniyelik HEARTBEAT_LOST zaman çizelgesi](/images/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/bridge-architecture.svg)

Tam burada güzel bir **App Lab tuzağına** denk geldik: Güvenlik mekanizmasını (`60 sn` nabız kesilirse MCU'nun güvenli moda geçmesi) test etmek için App Lab'de **Stop** düğmesine bastık. Ama Stop düğmesi sadece Python'u değil, **MCU dâhil tüm uygulamayı** durduruyormuş! Haliyle `HEARTBEAT_LOST` olayını, uygulamayı durdurmadan Python tarafında heartbeat gönderimini bilerek keserek doğruladık.

Bir de işimizi çok kolaylaştıran küçük bir test numarası bulduk: Donanım test sketch'lerini yüklerken Python tarafı eksik RPC yüzünden çökmesin diye `python/main.py` dosyasını geçici olarak 3 satırlık sakin bir bekleme döngüsüne aldık (`App.run(user_loop=lambda: time.sleep(1))`).

## İki risk maddesini tek günde kapatmak (9 Aralık)

Yazılım planında iki büyük soru işareti vardı:

1. **Zephyr üzerinde kesme (interrupt) kararlı mı?** Kart **`arduino:zephyr 1.1.0`** çekirdeğinde çalışıyor. Planda *"attachInterrupt kararsız çıkarsa 1 ms yoklamaya geçilir"* diye bir yedek senaryo yazmıştık. `D2/D3` pinlerinde `RISING` kesmesini test ettik: sayım kümülatif ve kararlı arttı, hareket durunca anında durdu. **Risk kapandı.**
2. **DHT22 kütüphanesi bu çekirdekte sorun çıkarır mı?** `D12` pininde `3,3 V` beslemeyle **`DHT sensor library 1.4.7`** tıkır tıkır çalıştı (`24,4 °C`, `%40,6 RH`, ardışık okumalarda `±0,1` sapma).

## Bu günde öğrendiklerimiz

> **1.** Hibrit bir kartı devreye bağlamadan önce tek başına USB-C ile ayağa kaldır; ağ ve yazılım katmanını temizlemeden donanım arızası arama.
> **2.** Uzak ekip paylaşımında `Tailscale Share` + `Disable key expiry` ikilisi hem güvenli hem de uzun soluklu deneylerde hayat kurtarıyor.
> **3.** Güvenlik zaman aşımını (`HEARTBEAT_LOST`) gerçekten test et — App Lab'in Stop tuşu her şeyi kapattığı için gerçek bir Python kilitlenmesini simüle etmiyor.

---

## Meraklısına: teknik detaylar ve komutlar

### Ağ, SSH ve Tailscale kurulumu
- **Kart adı:** `berceste` (varsayılan `arduino` şifresi değiştirildi).
- **SSH etkinleştirme:** App Lab ayarlarından Network Mode/SSH açıldı. *(Alternatif CLI yolu, USB-C bağlıyken `adb shell` içinden: `arduino-app-cli system network-mode enable` veya `sudo systemctl enable --now ssh`.)*
- **Tailscale kurulumu:**
```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
```
- **Operasyonel ayarlar:** Admin panelde `Disable key expiry` etkin, ekip erişimi `Share` (tek cihaz) ile verildi.

### Yazılım ortamı ve RouterBridge sözleşmesi
- **MCU platformu:** `arduino:zephyr 1.1.0` (STM32U585 Cortex-M33).
- **MPU Python ortamı:** `CPython 3.13.18` (`/usr/local/bin/python`, `.cache/.venv`), App Lab uygulaması: `suiz`.
- **Doğrulanan RPC kanalları:**
  - `suiz_reading` (MCU → Python): 11 alan (`ver, bed, seq, ms, s5, s10, flow, float_ok, pump_on, st5, st10`).
  - `suiz_heartbeat` (Python → MCU): 15 sn aralık, kart LED'i ile görsel doğrulama.
  - `suiz_irrigate` (Python → MCU): Pompasız güvenli yanıt `"OK"`.
  - `suiz_safety` (MCU → Python): 60 sn heartbeat kesintisi sonrası `"HEARTBEAT_LOST"` doğrulandı.
- **Donanım testleri sırasında Python bekleme döngüsü:**
```python
import time
from arduino.app_utils import App

App.run(user_loop=lambda: time.sleep(1))
```

### Çekirdek doğrulama sonuçları (9 Aralık 2026)
- **Kesme (`D2/D3`):** `attachInterrupt(digitalPinToInterrupt(...), ..., RISING)` kararlı — `1 ms` yoklama yedek planına gerek kalmadı.
- **Ortam sensörü (`D12`, `3,3 V`):** `DHT sensor library 1.4.7` ile `T = 24,4 °C`, `RH = 40,6 %` (ardışık okuma sapması `±0,1`).

> **Suİz Donanım Günlüğü Serisi:** [1. Plan vs. Balkon](/tr/blog/suiz-plan-vs-balcony-reality/) → **2. UNO Q Kurulum ve Bridge** → [3. Tezgâh Testi ve EMI](/tr/blog/suiz-bench-testing-mosfet-emi-float-switch/) → [4. Akış Sensörü Kalibrasyonu](/tr/blog/suiz-flow-sensor-calibration/) → [5. Nem Sensörü Dedektifliği](/tr/blog/suiz-capacitive-moisture-sensor-detective/)
