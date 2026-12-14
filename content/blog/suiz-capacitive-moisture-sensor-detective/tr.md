---
title: "Kapasitif nem sensörü dedektifliği: 3,3 V tuzağı, aseton sürprizi ve ısınınca çalışan çipler"
date: 2026-12-14
kind: article
summary: "Kâğıt üstünde 'tak ve oku' duran ucuz kapasitif nem sensörleriyle iki günlük dedektiflik: 3,3 V regülatör tuzağı, aloe veralı aseton, fönle dirilip soğuyunca ölen 4 kart ve batık maliyeti reddetmek."
cover: /images/blog/suiz-capacitive-moisture-sensor-detective/cover.jpg
tags: [suiz, donanım, sensörler]
---

> **Suİz Donanım Günlüğü · Bölüm 5/5** — Önceki: [Akış Sensörü Kalibrasyonu](/tr/blog/suiz-flow-sensor-calibration/)

Akış sensöründeki paraziti çözüp rahat bir nefes aldıktan hemen ertesi gün, 11 Aralık'ta sırada "kolay" iş vardı: eldeki **6 adet v2.0 (HW-390)** kapasitif toprak nem sensörünü UNO Q'ya takıp okumak. Altı üstü bir analog pin, ne kadar zor olabilirdi ki?

İki gün sonra kendimizi elimizde saç kurutma makinesiyle kozmetik aseton şişesinin içindekiler listesini okurken bulduk.

## Perde 1: 3,3 V tuzağı ve ders kitabı gibi boşalan kondansatör

Planda yazdığı gibi sensörleri UNO Q'nun **`3,3 V`** pininden besleyip 12-bit analog girişten (`A0`, `0–4095`) okumaya başladık.

İlk sensör suya batırsak da çıkarsak da ölü gibi aynı yerde sayıklıyordu: `46, 47, 48, 50, 51, 52, 54`. İkinci sensör ise havada kendi hâlinde dururken önce `2200`'e fırladı, ardından mükemmel bir matematiksel eğriyle adım adım sıfıra doğru indi: `2200 → 2014 → 1856 → 1725 → ... → 59`.

![HW-390 sensörünün 3,3 V altında A0 pininde oluşturduğu gerçek 55 noktalı RC boşalma eğrisi](/images/blog/suiz-capacitive-moisture-sensor-detective/rc-discharge.svg)

Bu kadar kusursuz bir üstel düşüş görünce anladık: bu bir nem ölçümü değil, **ders kitabı gibi bir RC kondansatör boşalmasıydı**.

Suçlu kartın üstündeki minicik 3 bacaklı **`662K` (3,3 V LDO)** voltaj regülatörüydü. Girişine zaten `3,3 V` verdiğimizde regülatör kendi gerilim düşümü yüzünden çıkışı `~2,9 V` civarına indiriyordu; bu da karttaki 555 zamanlayıcı osilatörünü susturmaya yetiyordu. Bizim ekranda izlediğimiz o pürüzsüz eğri, susmuş devrenin çıkış kondansatörünün yavaşça boşalmasıydı.

## Perde 2: 5 V verince ikiye ayrılan dünya

Beslemeyi **`5 V`** yaptığımız anda 6 kart bıçak gibi ikiye ayrıldı:

- **Hiç dokunulmamış (ojesiz) 2 sensör** tertemiz çalıştı:
  - **U1:** Havada **`2,20 V`** → Suda **`1,20 V`**
  - **U2:** Havada **`1,74 V`** → Suda **`0,40 V`**
  *(İkisi de `≤ 2,20 V` olduğu için UNO Q'nun 3,3 V analog girişleri için tamamen güvenliydi.)*
- **Üst elektroniğine şeffaf oje sürülmüş 4 sensör** ise **`0 V`** veriyordu — üstelik multimetreyle ölçtüğümüzde `662K` regülatörünün girişi **`5,0 V`**, çıkışı sapasağlam **`3,3 V`** olduğu hâlde!

*(Bu arada test sırasında JST–jumper ekine parmak değince anlık `~1 V` görülmesi bizi kısa bir süre "acaba temassızlık mı?" diye oyaladı; meğer elimiz plastik aralıktan vücut kapasitansını aktarıyormuş.)*

## Perde 3: Aloe veralı aseton ve fönle dirilen çipler

12 Aralık'ta o 4 kartın üstündeki şeffaf ojeyi temizlemek için saatlerce uğraştık. Önce evdeki **kozmetik oje çıkarıcı (aseton)** ile sildik: 2 kart `0 V`, 2 kart `0,10 V` verdi. Bolca yıkayınca 3'ü geçici olarak canlandı ama kısa süre sonra voltajları yine düştü.

Sonunda şişenin arkasındaki **içindekiler listesini** okuyunca gülsek mi ağlasak mı bilemedik:
> *Aqua (su), gliserin, propilen glikol, parfüm, pantenol, tokoferil asetat, benzofenon-4, trietanolamin, aloe barbadensis yaprak özü…*

Yani yüksek empedanslı osilatör devresine el kremi kıvamında, buharlaşmayan ve nem tutan (higroskopik) bir kokteyl sürmüşüz!

Bu kez kartları kolonyayla yıkayıp **saç kurutma makinesiyle** kuruttuk. Ve o inanılmaz an geldi: **4 sensörün hepsi birden dirildi!** Ama birkaç dakika sonra, kartlar oda sıcaklığına soğuyunca **hepsi tekrar `0 V`'a düştü** — `662K` hâlâ `5 V → 3,3 V` verirken.

Bunun arkasında iki olası fiziksel neden vardı:
1. **Termal eşik (`NE555` tuzağı):** Ucuz HW-390 klonlarında `3,3 V` LDO arkasında aslında en az `4,5 V` isteyen bipolar `NE555` bulunabiliyor. Oda sıcaklığında `3,3 V`'ta osilasyona başlayamayan çip, fönle ısınınca (transistör `V_BE` eşiği düşünce) çalışıyor; soğuyunca tekrar kilitlenip `0 V`'a düşüyor.
2. **Çip altına hapsolan nem/kalıntı:** Kolonya da yaklaşık %20 su ve esans içerir; ısınınca uzaklaşan kalıntı soğuyunca 8 bacaklı çipin altında tekrar sinyali boğar.

![Kapasitif toprak nem sensörü yalıtım haritası: üst SMD bileşenlere asla kaplama sürülmez, yalnızca beyaz çizgi altındaki PCB kesim kenarları yalıtılır](/images/blog/suiz-capacitive-moisture-sensor-detective/sensor-anatomy.svg)

## Perde 4: Batık maliyet tuzağını reddetmek

Saatlerce uğraştıktan sonra insanın içinden *"şu 4'ü bir şekilde kurtarayım, kalan 2 sağlamı da yanına koyarım"* demek geliyor. Ama 12–14 Aralık'ta net bir mühendislik çizgisi çektik:

1. **4 kararsız kart kesin olarak elendi:** Tek ekimlik ve geri dönüşü olmayan bir A/B deneyinin ortasında soğuyup `0 V`'a düşme riski taşıyan sensöre güvenilmez.
2. **2 sağlam v2.0 kartı da deney dışı bıraktık (`14 Aralık`):** Deneyin bir yatağında v2.0, diğerinde yeni alacağımız v1.2 kullanmak iki yatak arasında sistematik donanım farkı yaratabilirdi. İkisini yedek/tezgâh için kenara ayırdık.
3. **Temiz başlangıç:** 12 Aralık gecesi Türkiye'de stok kalan son siteden **8 adet v1.2 kapasitif nem sensörü** sipariş ettik (teslimat ~17 Aralık). Deneydeki 4 kanalın tamamı bu 8 kart arasından seçilecek **4 özdeş v1.2** ile kurulacak — ve üst SMD elektroniğe kesinlikle hiçbir şey sürülmeyecek, yalnızca beyaz çizgi altındaki PCB kesim kenarları yalıtılacak.
4. **Takvim bedelini dürüstçe ödedik:** Kod/donanım dondurma `20 Aralık`'a, A/B deneyi **16 güne** (`21 Aralık – 5 Ocak`, su bütçesi `34 / 27 / 21 mm`) güncellendi; `6 Ocak` hasat ve `15 Ocak` yayın korundu.

## Bu günde öğrendiklerimiz

> **1.** Üzerinde `662K` (3,3 V LDO) bulunan kapasitif nem sensörlerini `3,3 V` ile değil **`5 V`** ile besle (çıkışları zaten `≤ 2,20 V` olduğu için 3,3 V ADC için güvenli).
> **2.** Elektronik karta asla kozmetik aseton sürme — aloe vera ve gliserin cilt için harika, 555 osilatörü için felakettir.
> **3.** Üst SMD elektroniği çıplak bırak; yalıtımı yalnızca beyaz çizgi altındaki PCB kesim kenarlarına yap.
> **4.** Saatlerce uğraştığın kararsız bir parçayı "emek verdim" diye deneye sokma; bilimsel bütünlük batık maliyetten önemlidir.

---

## Meraklısına: teknik detaylar ve ham ölçümler

### 3,3 V beslemede yakalanan ham ADC kayıtları (`A0`, 12-bit `0–4095`, 11 Aralık)
- **Sensör 1 (havada/suda tepkisiz):** `46, 47, 48, 50, 51, 52, 54`
- **Sensör 2 (havada kendi kendine RC boşalması, 55 ardışık okuma):**
```text
2200 → 2014 → 1856 → 1725 → 1606 → 1497 → 1399 → 1313 → 1228 → 1150 →
1082 → 1016 →  955 →  893 →  840 →  788 →  738 →  692 →  648 →  602 →
 562 →  526 →  488 →  451 →  422 →  389 →  355 →  330 →  306 →  281 →
 260 →  234 →  213 →  195 →  180 →  163 →  149 →  137 →  122 →  112 →
 104 →   95 →   89 →   84 →   80 →   77 →   73 →   72 →   70 →   66 →
  64 →   63 →   61 →   60 →   59
```

### 5 V besleme karşılaştırması (6 adet HW-390 v2.0, Robocombo)

| Grup | Adet | `662K` Çıkışı | Havada | Suda | Karar |
| --- | --- | --- | --- | --- | --- |
| Sağlam `U1` (ojesiz) | 1 | `3,3 V` | `2,20 V` | `1,20 V` | Tezgâh / yedek (deney dışı) |
| Sağlam `U2` (ojesiz) | 1 | `3,3 V` | `1,74 V` | `0,40 V` | Tezgâh / yedek (deney dışı) |
| Ojeli + temizlenenler | 4 | `3,3 V` (`5,0 V` giriş) | `0 V` (fönle ısınınca geçici aktif) | — | Kesin elendi |

### Yeni tedarik ve güncellenen deney takvimi
- **Sipariş (`12 Aralık` gecesi):** `8× v1.2` kapasitif toprak nem sensörü (teslimat `~17 Aralık`) → `4` özdeş deney kanalı + `4` yedek.
- **Kod / donanım dondurma:** `20 Aralık 2026`.
- **E5 A/B deneyi:** `16 gün` (`21 Aralık – 5 Ocak`), ölçeklenen su bütçesi `34 / 27 / 21 mm`.
- **Hasat ve yayın:** `6 Ocak` hasat, `15 Ocak` yayın (sabit).

> **Suİz Donanım Günlüğü Serisi:** [1. Plan vs. Balkon](/tr/blog/suiz-plan-vs-balcony-reality/) → [2. UNO Q Kurulum ve Bridge](/tr/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → [3. Tezgâh Testi ve EMI](/tr/blog/suiz-bench-testing-mosfet-emi-float-switch/) → [4. Akış Sensörü Kalibrasyonu](/tr/blog/suiz-flow-sensor-calibration/) → **5. Nem Sensörü Dedektifliği**
