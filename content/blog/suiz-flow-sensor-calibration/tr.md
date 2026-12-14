---
title: "Datasheet'e güvenseydik bitkileri yüzdürecektik: akış sensörü maceramız"
date: 2026-12-10
kind: article
summary: "Yarım saatlik mezür ölçümü diye oturduk; önce hortum kaçırdı, sonra Arduino küstü, bir ara da yanlışlıkla Türkiye elektrik şebekesini dinledik. (Teknik detaylar en altta.)"
cover: /images/blog/suiz-flow-sensor-calibration/cover.jpg
tags: [suiz, arduino, donanım]
---

> **Suİz Donanım Günlüğü · Bölüm 4/5** — Önceki: [Tezgâh Testi ve EMI](/tr/blog/suiz-bench-testing-mosfet-emi-float-switch/) · Sonraki: [Nem Sensörü Dedektifliği](/tr/blog/suiz-capacitive-moisture-sensor-detective/)

[Suİz](/tr/blog/two-ideas-one-accepted/) prototipi için masaya oturduğumuzda plan son derece masumdu: kovadan mezüre su basacağız, akış sensörünün kaç tık saydığına bakacağız, bir bölme işlemi yapıp kalkacağız. Toplasan yirmi dakika.

Donanım projelerinde "toplasan yirmi dakika" dediğiniz an, evren bunu kişisel bir meydan okuma olarak algılar.

## Perde 1: Suyu hortumun içinde tutabilmek

Elektriğe geçmeden önce ilk rakibimiz fizik oldu. Önceki denemelerden biraz genişlemiş silikon hortum, daha ince olan çekvalf girişine bol geldi. Kablo bağıyla sıktık, yine sızdırdı. Çekvalf ucunu teflon bantla biraz kalınlaştırıp hortumu zorla geçirince masa göle dönmekten kurtuldu.

Güzel, su artık olması gereken yerden akıyor. Sıra ölçümde.

## Perde 2: Suyu görünce küsen Arduino

Kuru testlerde saatlerce tek bir aksaklık çıkarmayan Arduino UNO Q, pompayı suya sokup çalıştırdığımız anda bağlantıyı kesti. Tekrar denedik, yine kesti. Sanki su görünce panikliyordu.

Meğer aynı breadboard hattına bağladığımız minik dalgıç pompa, çalışırken tüm elektriksel gürültüsünü doğrudan UNO Q'nun kulağına bağırıyormuş. Hatta bir kondansatör, pompa uçlarına da bir diyot ekleyip "sen biraz sakin ol" deyince bağlantı kopması bıçak gibi kesildi.

## Perde 3: Yanlışlıkla elektrik şebekesi dinlemek

Nihayet ilk tam ölçümü aldık. Mezüre yarım litre su doldu, süre makul, her şey yolunda görünüyor. Ekrana bir baktık: **107 binin üzerinde darbe**.

İnternette bu sensör için yarım litrede yaklaşık 3 bin darbe yazıyor. Bizimki 35–40 katını saymıştı. Ya minik pompamız gizlice süpersonik hıza ulaştı ya da ortada ciddi bir yalan var.

İpucu pompayı kapattığımızda geldi. Su durmuştu ama sayaç her yarım saniyede **tam 25** artmaya devam ediyordu. Dakikalarca, metronom gibi.

25 darbe / 0,5 saniye = **tam 50 Hz**. Tebrikler, akış sensörü değil, Türkiye elektrik şebekesini dinleyen bir anten yapmışız.

Breadboard'a yakından bakınca dirençlerden birinin bacağının yuvaya tam oturmadığını gördük. Bacağı yerine bastırdığımız an sayaç sustu.

## Perde 4: Sensöre flüt gibi üflemek

"Tamam, bitti" deyip tekrar su bastık. Boşta sıfır, ama pompa çalıştığı an sayaç yine saniyede bin küsür darbe uydurmaya başladı. İşin garibi, iki darbe arasındaki süre 3 mikrosaniyeye kadar düşüyordu. İçindeki plastik pervanenin o hızda dönmesi için su değil roket yakıtı basmamız gerekirdi.

Sorun sensörde mi diye anlamak için pompanın fişini prizden çektik ve sensöre ağızla üfledik. 967 darbe boyunca tek bir kayıp, tek bir gürültü yok. Yani sensör de Arduino da turp gibiydi; tek dertleri pompayla aynı odada bulunmaktı.

Suçlu sonunda yakalandı: UNO Q'yu korumak için araya koyduğumuz dirençler yüzünden sensörün sinyali, kartın "bu 1 mi 0 mı?" eşiğinin sadece `0,19 V` üzerinde geziyordu. Yani pompa uzaktan hapşırsa, Arduino bunu "galiba su akıyor" diye sayıyordu.

## Final: Dirençleri söküp rahatlamak

Gerilim bölücüyü tamamen söktük ve sensörü doğrudan UNO Q'nun `3,3 V` hattından besledik. Yazılıma da ufak bir `2 ms` filtre koyduk.

Sonuç? Saniyede saat gibi işleyen 12–13 darbe. Ne parazit kaldı, ne sahte sayım. Üstelik pompa devresiyle UNO Q'nun artık ortak toprak hattına bile ihtiyacı kalmadı; ikisi kendi dünyasında mutlu mesut yaşıyor.

![2,50 V gerilim bölücülü parazitli sinyal ile 3,30 V doğrudan beslemeli temiz kare dalga karşılaştırması](/images/blog/suiz-flow-sensor-calibration/signal-noise.jpg)

## Ve günün asıl sürprizi

Bunca uğraştan sonra mezürle gerçek katsayıları çıkardık. İnternette her yerde bu sensör için **5880 darbe/L** yazıyor. Bizim elimizdeki iki sensörün gerçek ölçümü ise **~1900 darbe/L** çıktı.

Yani datasheet'teki sayıyı kopyalayıp geçseydik, Suİz bitkileri sulamak yerine istediğimiz suyun neredeyse **3 katını** basıp saksıyı küçük bir havuza çevirecekti. Yirmi dakikalık iş bir günümüzü aldı ama bitkiler bize borçlu.

![Ölçülmüş 1× sulama ile datasheet varsayımıyla 3× taşan saksı karşılaştırması](/images/blog/suiz-flow-sensor-calibration/three-times-water.jpg)

---

## Meraklısına: teknik detaylar ve ölçümler

Hikâyenin arkasındaki tüm devre, tanı ve kalibrasyon verileri şöyle:

### Donanım ve başlangıç düzeneği
- **Sistem:** Arduino UNO Q (STM32U585 MCU + Linux MPU), iki adet YF-S401 Hall etkili akış sensörü (A ve B).
- **Su hattı:** Mini dalgıç pompa (kovada) → `4×6 mm` silikon hortum → çekvalf (teflon bantla sızdırmazlaştırılmış) → YF-S401 → `1 L` mezür.
- **İlk besleme ve sinyal hattı:** Pompa ve sensör ortak `5 V 2 A` adaptör + breadboard hattında, adaptör `GND`'si UNO Q `GND` ile birleşik. Sinyal hattında `10 kΩ / 20 kΩ` gerilim bölücü (`D2`, `RISING` kesmesi). Sensörün dahili `10 kΩ` pull-up direnciyle birlikte HIGH seviyesi `2,50 V`'ta kalıyordu.

### Hata ayıklama özeti
1. **Bağlantı kopması:** Fırçalı DC pompa kaynaklı motor gürültüsü ve ters gerilim sıçraması. Breadboard güç hattına `1000 µF` elektrolitik kondansatör ve pompa uçlarına `1N4007` flyback diyot eklenince tamamen çözüldü.
2. **Boşta `50,0 Hz` sayım:** `20 kΩ` direncin `GND` bacağı breadboard'a tam oturmamıştı (`D2` yüksek empedansla boşta kalıyordu). Bacak oturtulunca boşta sayım `0 Hz`'e düştü.
3. **Pompa çalışırken `~1.370 Hz` parazit:**
   - Beslemeyi ayırmak tek başına yetmedi; mikrosaniye tanı kodunda `minGapUs = 3 µs` ölçüldü (mekanik pervane için imkânsız).
   - Adaptör prizden çekilip ağızla üflendiğinde `967` darbede `raw = clean` (`minGapUs = 5.846–31.027 µs`) — sensör ve `D2` kesmesi sağlam.
   - Pompa ve adaptör `30–40 cm` uzağa alınınca hortumsuz parazit `~500 kat` düştü (`~1.250/sn → ~2–3/sn`), ancak hortum takılıp su basılınca geri geldi.
   - **Kök neden:** `2,50 V` HIGH çıkışı ile STM32U585'in `V_IH ≈ 2,31 V` eşiği arasında yalnızca `0,19 V` gürültü payı kalıyordu.
4. **Kesin çözüm:** Gerilim bölücü sökülüp YF-S401 doğrudan UNO Q `3.3V` / `GND` / `D2` pinlerine bağlandı ve `2 ms` (`2000 µs`) ISR filtresi eklendi.
   - HIGH seviyesi `3,30 V`'a çıktı (gürültü payı `~5 kat` arttı).
   - `D2 / D3` pinlerine `3,3 V` üstü gerilim gelmesi fiziksel olarak imkânsız hâle geldi.
   - Pompalar opto-izoleli `LR7843` MOSFET kartlarıyla ayrı `5 V` adaptörden beslendiği için UNO Q ile ortak `GND` gerekmiyor (tam galvanik yalıtım).

### Kalibrasyon ölçümleri (`3,3 V` doğrudan besleme, `2 ms` ISR filtresi, çekvalf takılı)

| Sensör | Ölçüm | Hacim | Süre | `raw` | `clean` | `darbe/L` | Debi (L/dk) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **A** | 1 | 500 mL | 75,55 sn | 1024 | **1020** | 2040 | 0,397 |
| **A** | 2 | 500 mL | 72,45 sn | 951 | **949** | 1898 | 0,414 |
| **A** | 3 | 200 mL | 30,39 sn | 400 | **395** | 1975 | 0,395 |
| **A (Ort.)** | — | — | — | — | — | **1971 (±%3,5)** | **0,40** |
| **B** | 1 | 500 mL | 71,03 sn | 940 | **936** | 1872 | 0,422 |
| **B** | 2 | 200 mL | 29,52 sn | 387 | **384** | 1920 | 0,407 |
| **B (Ort.)** | — | — | — | — | — | **1896 (±%1,3)** | **0,41** |

### Suİz'de güncellenen parametreler
- **Gerçek vs. datasheet:** `5880 darbe/L` yerine `1971 darbe/L` (A) ve `1896 darbe/L` (B) — yaklaşık **3 kat** fark.
- **Alt debi kontrolü:** `0,40–0,41 L/dk`, YF-S401 alt sınırı olan `0,30 L/dk`'nın üzerinde.
- **`1 mm (= 170 mL)` dozu:** `~335 darbe` (Yatak A) / `~322 darbe` (Yatak B), süre `~25 sn` (MCU `60 sn` sınırının yarısından az).
- **`50 sn` büyük doz parça sınırı:** `~335 mL` (`≈ 2,0 mm`).
- **MCU günlük tavan (`DAILY_LIMIT`, `≈ 1,5 L`):** Geçici `9000` darbe tavanı gerçek katsayılarla `~3000 darbe` olarak güncellenecek.

> **Suİz Donanım Günlüğü Serisi:** [1. Plan vs. Balkon](/tr/blog/suiz-plan-vs-balcony-reality/) → [2. UNO Q Kurulum ve Bridge](/tr/blog/suiz-arduino-uno-q-bringup-tailscale-bridge/) → [3. Tezgâh Testi ve EMI](/tr/blog/suiz-bench-testing-mosfet-emi-float-switch/) → **4. Akış Sensörü Kalibrasyonu** → [5. Nem Sensörü Dedektifliği](/tr/blog/suiz-capacitive-moisture-sensor-detective/)
