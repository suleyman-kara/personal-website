---
title: "Kartı yakmadan tezgâh testi: MOSFET, 1500 V sanan multimetre ve ters şamandıra"
date: 2026-12-07
kind: article
summary: "Arduino UNO Q'ya tek bir sinyal kablosu bile bağlamadan önce güç elektroniğini, pompaları ve şamandırayı tezgâhta tek tek sınadık — fırçalı motor ucuz multimetremizi 1500 V gördüğüne inandırdı."
cover: /images/blog/suiz-bench-testing-mosfet-emi-float-switch/cover.jpg
tags: [suiz, donanım, güç-elektroniği]
---

> **Suİz Donanım Günlüğü · Bölüm 3/5** — Önceki: [UNO Q Kurulum ve Bridge](/tr/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) · Sonraki: [Akış Sensörü Kalibrasyonu](/tr/blog/suiz-flow-sensor-calibration/)

Yeni ve pahalı bir mikrodenetleyiciye tüm kabloları tek seferde bağlayıp fişi takmak cesaret değil, kumardır. 7 Aralık'ta tezgâhın başına tek bir altın kuralla oturduk: **UNO Q'nun 3,3 V lojik pinlerine (`D2/D3`, `D10/D11`, `A0–A3`) bu aşamada tek bir tel bile bağlanmayacak.**

Önce güç elektroniği, pompalar ve mekanik sensörler kendi başına, sadece multimetre ve su kovasıyla hesap verecekti.

## Önce enerjisiz kontrol, sonra 5 V adaptör

İlk iş, iki **LR7843** opto-izoleli MOSFET kartını enerjisiz hâlde multimetrenin bip (süreklilik) moduyla kontrol etmek oldu: komşu pedler arasında kısa devre yok, klemens vidasından lehim pedine süreklilik var. Klemensli jak erkek çıktığı için fişini kesip klemenslediğimiz `5 V` adaptörün `+5 V` ve `GND` uçlarını da ölçüp işaretledik.

## 5 V'luk devrede "1500 V" gören multimetre

Planlanan `1N5819` yerine eldeki **`1N4007`** aksiyel flyback diyotları taktık: gri çizgili katot `+`'da, çizgisiz anot `LOAD`'da. Görevi, pompa aniden durduğunda bobinden fırlayan ters gerilim sıçramasını kendi üstünden güvenle dolaştırıp sönümlemek.

İki MOSFET kartını da **`3,3 V`** tetik sinyaliyle su içindeki pompa yükü altında denedik. Tetik verilince tam açılıyor, çekilince anında kapanıyor; 5–10 saniyelik çalışmada en ufak ısınma yok.

Derken günün en komik anı geldi. Pompa çalışırken ve MOSFET LED'i yanarken ucuz dijital multimetremizle (`DT830D`) `+` ile `LOAD` arasını ölçmeye kalktık. Ekran bir anda paniğe kapıldı — kademeyi `1000 V`'a alsak bile ekranda **`1500`** gibi akıl almaz bir sayı yanıp sönüyordu.

Elbette 5 voltluk kovada 1500 volt üretmemiştik. Fırçalı DC dalgıç pompanın komütatör arkından saçılan yüksek frekanslı elektromanyetik gürültü (EMI), ucuz multimetrenin analog-dijital dönüştürücüsünü şaşırtıyordu. O gün gülüp geçtiğimiz bu sahne, kalıcı devrede MOSFET yanlarına **`1000 µF`** filtre kondansatörleri (`C1/C2`) koymanın ne kadar hayati olduğuna dair ilk saha uyarısıydı — ve 3 gün sonra akış sensöründe aynı gürültüyle tekrar yüzleşecektik.

## Pompa kabloları ve 1,5 metrelik sınav

Mini dalgıç pompaların kendi ince kabloları kısa geldiği için **`24 AWG`** tek damar montaj kablosuyla uzattık; ek yerlerini lehimleyip **ısı büzüşmeli makaronla** yalıttık. Su içine girme riskine karşı da iki katmanlı önlem aldık: makaron uçlarını silikonla mühürlemek ve `12 L` kovaları `5–6 L` doldurarak ek noktasını her zaman su seviyesinin üstünde tutmak. İki pompa da **`1–1,5 metre`** basma yüksekliğinde performans kaybetmeden suyu bastı.

## Şamandırayı ters çevirip "Fail-Safe" yapmak

Su kovası boşaldığında pompa kuru çalışmasın diye dikey tip manyetik şamandıra kullanıyoruz. Ama burada küçük bir mühendislik inceliği var: **Fail-Safe (güvenli arıza) mantığı**.

İstediğimiz düzen şu:
- Su **varken** kontak **kapalı** (devre tamam),
- Su **bitince** — *ya da kablo koparsa!* — kontak **açık**.

Böylece sadece su bittiğinde değil, kablo yerinden çıkıp koptuğunda da sistem "su yok (`TANK_LOW`)" deyip pompayı güvenle kilitliyor. Gelen şamandıraların mantığı ise tam tersiydi. Alttaki minik **C-segmanı** dikkatlice çıkardık, yüzer gövdeyi çubukta **ters çevirip** segmanı geri taktık. Multimetre bip testiyle ikisi de doğrulandı: yukarıda (su var) = bip, aşağıda (su yok) = sessizlik.

![Ters çevrilmiş Fail-Safe şamandıra mantığı ve 1N4007 flyback diyot devresi](/images/blog/suiz-bench-testing-mosfet-emi-float-switch/safety-circuits.svg)

## Bir sonraki yazıya köprü: masum görünen 2,50 V

Günün sonunda iki **YF-S401** akış sensörünü `10 kΩ / 20 kΩ` gerilim bölücüyle ölçtük: dururken `0 V` veya **`2,50 V`**, üflerken ortalama **`~1,30 V`** (en çok `2,50 V` — UNO Q'nun 3,3 V pinleri için güvenli).

Tezgâhta bu kadar masum görünen o `2,50 V` sinyalin, 3 gün sonra fırçalı pompa devreye girince neden saniyede `~1.370` sahte darbe uydurduğunun hikâyesi ise hemen [bir sonraki bölümde](/tr/blog/suiz-flow-sensor-calibration/).

## Bu günde öğrendiklerimiz

> **1.** Yeni kartı korumak için güç modüllerini önce tek başına, lojik pinleri bağlamadan test et.
> **2.** Fırçalı DC pompa ucuz multimetreyi bile `1500 V` gördüğüne inandırabiliyorsa, filtre kondansatörü (`1000 µF`) ve flyback diyot (`1N4007`) opsiyon değil zorunluluktur.
> **3.** Şamandırayı su varken *kapalı* olacak şekilde ters çevir; kopan bir kablo bile sistemi güvenli moda soksun.

---

## Meraklısına: teknik detaylar ve tezgâh kayıtları

- **İzolasyon kuralı:** UNO Q'nun `D2/D3`, `D10/D11`, `A0–A3` pinleri bu fazda hiç bağlanmadı.
- **MOSFET + Flyback:** İki adet opto-izoleli `LR7843` kartı, `3,3 V` tetik altında su yüküyle test edildi (5–10 sn çalışmada ısınma yok). Planlanan `1N5819` yerine eldeki `1N4007` takıldı (gri çizgili katot `+`, anot `LOAD`).
- **EMI gözlemi:** `DT830D` multimetre, pompa çalışırken `+` ile `LOAD` arasında `1000 V` kademesinde dahi `1500` gösterdi (fırça arkı EMI'si) → kalıcı devrede MOSFET yanına `1000 µF` (`C1/C2`) gereksinimi doğrulandı.
- **Pompa uzatma & basma yüksekliği:** `24 AWG` tek damar hook-up wire + lehim + ısı büzüşmeli makaron (ek yeri `12 L` kovada `5–6 L` su seviyesinin üstünde + silikon mühür planı). İki pompa da `1–1,5 m` basma yüksekliğinde sorunsuz.
- **Şamandıra:** C-segman çıkarılıp yüzer gövde `180°` çevrildi. Yukarıda (su var) = kapalı/bip, aşağıda (su yok veya kopuk tel) = açık (`TANK_LOW`).
- **YF-S401 ilk kontrol (`10 kΩ / 20 kΩ` bölücü):** Dururken `0 V` veya `2,50 V`, üflerken ortalama `~1,30 V` (maks. `2,50 V`).

> **Suİz Donanım Günlüğü Serisi:** [1. Plan vs. Balkon](/tr/blog/suiz-plan-vs-balcony-reality/) → [2. UNO Q Kurulum ve Bridge](/tr/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → **3. Tezgâh Testi ve EMI** → [4. Akış Sensörü Kalibrasyonu](/tr/blog/suiz-flow-sensor-calibration/) → [5. Nem Sensörü Dedektifliği](/tr/blog/suiz-capacitive-moisture-sensor-detective/)
