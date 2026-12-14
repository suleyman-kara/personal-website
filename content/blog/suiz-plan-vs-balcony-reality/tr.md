---
title: "Kâğıttaki plan vs. gerçek balkon: tasarımın sahayla çarpıştığı anlar"
date: 2026-11-29
kind: article
summary: "60×40 cm Avrupa kasası diye oturduk, 47×36 cm yerel kasayla döndük; 30 litre toprak su görünce çöktü, drenaj tepsisi bulunamadı. Bilimsel dürüstlüğü bozmadan sahaya nasıl uyum sağladık?"
cover: /images/blog/suiz-plan-vs-balcony-reality/cover.jpg
tags: [suiz, donanım, deney-tasarımı]
---

> **Suİz Donanım Günlüğü · Bölüm 1/5** — Sonraki bölüm: [Arduino UNO Q'yu sıfırdan ayağa kaldırmak](/tr/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/)

[Suİz](/tr/blog/two-ideas-one-accepted/) için deney tasarımını kâğıt üzerinde bitirdiğimizde her şey bir ders kitabı kadar pürüzsüzdü: `60 × 40 cm` iki Avrupa standart kasa, altlarında drenaj tepsileri, içinde dokusuz jeotekstil keçe, üstünde tertemiz `15 cm` toprak…

Sonra 28 Kasım'da sahaya çıktık. Gerçek balkonun, yerel nalburun ve ıslanan toprağın bizim PDF'imizden pek haberi yoktu.

## Kasa küçüldü ama mimari bizi kurtardı

Planı `60 × 40 cm` (`0,24 m²`) kasa üstünden yapmıştık. Sahada bulabildiğimiz iki özdeş plastik kasanın (biri Özçiçek, diğeri Can Ticaret) iç ölçüsü ise `47 × 36 cm`, derinliği `25 cm` çıktı. Yani gerçek yatak alanımız `≈ 0,17 m²`.

Eğer tüm sulama mantığını mililitre cinsinden koda gömmüş olsaydık her yeri baştan hesaplamak gerekecekti. Ama karar katmanını baştan **milimetre (`mm`)** biriminde kurmuştuk (`1 mm = 1 L/m²`). Tek bir alan parametresini güncelleyince `1 mm` sulama `240 mL` yerine otomatik olarak **`170 mL`** oldu.

Buradaki asıl ders şuydu: A/B deneyinde önemli olan kasanın kâğıttaki ölçüye birebir uyması değil, **iki yatağın birbiriyle birebir özdeş** olmasıydı. O gün tüm dokümanlarda ve şemalarda "saksı" kelimesini de emekliye ayırıp tek tip **"kasa"** diline geçtik. Su deposu olarak da ışık geçirmeyen, kapaklı iki özdeş **`12 L`** kova aldık — hem yosun ve sivrisinek oluşmasın hem de dışarıdan yağmur suyu karışmasın diye.

## 30 litre toprağın suya yenilmesi

29 Kasım'da ekim için kolları sıvadık. Hedefimiz netti: kök bölgesi derinliği en az `12 cm` (idealde `≈ 15 cm`) olmalıydı. Çünkü alt nem sensörünü **`10 cm`** derinliğe koyacaktık ve tabandaki 2–3 cm'lik doygun su tabakasının üstünde kalması gerekiyordu. Tabana çakıl ya da strafor koymadık — aksine, o tür katmanlar doygun tabakayı yukarı, tam sensörün burnunun dibine taşıyıp ölçümü bozuyor.

Kasa başına **`30 L`** toprak koyup **`4000 mL`** suyla ıslattık. Sonuç? Toprak öyle bir çöktü ki derinlik **`9–10 cm`**'ye indi. Alt sensörü o derinliğe koysak doğrudan tabandaki ıslak katmanı okuyacaktı.

Aynı marka topraktan kasa başına **`+20 L`** daha ekleyip (toplam **`50 L/kasa`**) üzerine **`2400 mL`** su karıştırdık. İki saatlik süzülmenin ardından cetveli daldırdık: iki kasada da tam **`16 cm`**.

![16 cm toprak profili kesiti ve kâğıt plan ile balkon gerçeği karşılaştırması](/images/blog/suiz-plan-vs-balcony-reality/crate-profile.svg)

Aynı gün saat `17:00`'de iki kasaya da ekim öncesi toplam **`6400 mL`** (`≈ 38 mm`) su verilmiş oldu. Roka tohumlarını 4 sıra hâlinde serptik ve ekim sonrası Aysima'dan ödünç aldığımız ölçü kabıyla kasa başına **`170 mL`** (`≈ 1 mm`) can suyu verdik.

## Bulunamayan malzemeler ve dürüst sınırlar

Sahada her malzeme katalogdaki gibi çıkmıyor. Dört noktada bilinçli uyarlama yaptık:

- **Jeotekstil keçe yerine dokuma PP örtü:** Plandaki `100–150 g/m²` dokusuz jeotekstil keçe bulunamadı. Yerine toprağı tutan ama suyu rahatça geçiren **siyah dokuma polipropilen (PP) zemin örtüsü** kullandık. Düz naylon suyu hapsedeceği için özellikle uzak durduk.
- **Drenaj tepsisi yerine takoz:** İki kasaya uygun tepsi bulamadık. Kasalar kendi suyunda yüzmesin diye masanın üstünde **takozlara** oturttuk. Bunun bedeli şu: alttan süzülen su (`D`) artık ölçülemeyecek. Bu boşluğu tahminle ya da uydurma bir sayıyla doldurmak yerine, raporlama sınırlarına açıkça *"D ölçülmez"* diye yazdık.
- **Adana yağmuruna karşı sera naylonu:** Kasım–Şubat Adana'da yağışlı dönem. Ölçülmeyen yağmur girdisi (`P`) bir A/B deneyini tek gecede geçersiz kılar. İki kasanın üstünü yanları havalandırmalı, tek parça **yarı saydam sera naylonu** ile örttük.
- **Tohum sayımı dürüstlüğü:** Tohumları tek tek sayarak değil serperek ektik. Bu yüzden çimlenme oranını kesin değil yaklaşık vereceğiz; A/B başlamadan önce de iki kasada **seyreltme** yaparak `≈ 4 cm` arayla eşit sayıda fide bırakacağız.

## Bu günde öğrendiklerimiz

> **1.** Birimleri fiziksel ölçekten bağımsız kur (`mm` vs. `mL`); kasa ölçüsü değiştiğinde mimari değil tek bir sabit değişsin.
> **2.** Toprağı ıslatmadan derinlik ölçme; `30 L` kuru toprak ıslanınca `9–10 cm`'ye çökebiliyor.
> **3.** Ölçemediğin şeyi (`D` drenajı, kesin tohum sayısı) tahminle süsleme — sınır olarak açıkça belgelemek, sahte hassasiyetten her zaman daha değerlidir.

---

## Meraklısına: teknik detaylar ve ölçüm kayıtları

### Plan vs. gerçek balkon tablosu

| Parametre | Kâğıttaki plan | Gerçek balkon düzeneği | Etkisi |
| --- | --- | --- | --- |
| Kasa iç ölçüsü | `60 × 40 cm` (`0,24 m²`) | `47 × 36 cm`, derinlik `25 cm` (`≈ 0,17 m²`) | `1 mm` sulama `240 mL → 170 mL` |
| Toprak hacmi / kasa | `30 L` | `50 L` (`60 L + 40 L` torbalardan eşit dağıtım) | 2 saat süzülme sonrası net `16 cm` derinlik |
| Su depoları | Kapaklı depolar | `2 × 12 L` ışık geçirmeyen kapaklı özdeş kova | Yosun, sivrisinek ve yağmur girişini engeller |
| Taban astarı | `100–150 g/m²` jeotekstil keçe | Siyah dokuma PP zemin örtüsü | Toprağı tutar, suyu geçirir |
| Drenaj | Alt tepsi (ölçümlü `D`) | Masa üstü takoz (serbest drenaj) | `D` ölçülmüyor; raporlama sınırına işlendi |
| Yağmur koruması | — | Yanları havalandırmalı yarı saydam sera naylonu | Ölçülmeyen yağmur girdisi (`P`) dışlandı |

### Ekim ve takvim kayıtları
- **Ekim zamanı:** `29 Kasım 2026, 17:00` — Roka tohumları 4 sıra serpme ekim.
- **Ekim öncesi ıslatma:** İlk `30 L` için `4000 mL` + ek `20 L` için `2400 mL` = **`6400 mL` (`≈ 38 mm`) / kasa**.
- **Can suyu:** Ekim sonrası **`170 mL` (`≈ 1 mm`) / kasa**.
- **Takvim revizyonu:** `23 Kasım`'da iki turlu plandan tek ekime geçildi; `14 Aralık`'taki sensör yenilemesiyle A/B penceresi 20 günden **16 güne** (`21 Aralık – 5 Ocak`), toplam su bütçesi de orantılı olarak **`34 / 27 / 21 mm`** seviyesine ölçeklendi (`6 Ocak` hasat, `15 Ocak` yayın sabit).

> **Suİz Donanım Günlüğü Serisi:** **1. Plan vs. Balkon** → [2. UNO Q Kurulum ve Bridge](/tr/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → [3. Tezgâh Testi ve EMI](/tr/blog/suiz-bench-testing-mosfet-emi-float-switch/) → [4. Akış Sensörü Kalibrasyonu](/tr/blog/suiz-flow-sensor-calibration/) → [5. Nem Sensörü Dedektifliği](/tr/blog/suiz-capacitive-moisture-sensor-detective/)
