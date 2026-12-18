/**
 * /edge-master — Edge Master ürün sayfası (18 Aralık 2026).
 *
 * Kullanıcı: "Edge Master çizim ürünü bana ait olduğu için buna özel bir
 * sayfa aç ve tüm özelliklerini kendi konusunda alarak orada anlat."
 *
 * KAYNAK — her satır ürünün kendi belgelerinden:
 *   claudes/edge-master/docs/PROJE.md       → kimlik, sürüm, teknoloji, açık işler
 *   claudes/edge-master/docs/OZELLIKLER.md  → bütün araçlar, kısayollar, modüller
 *   claudes/edge-master/docs/MIMARI.md      → çekirdek / WASM / arayüz katmanları
 *   claudes/edge-master/docs/CHANGELOG.md   → 0.22.0 ayrıntıları, test sayıları
 *
 * GÖRSELLER: programın kendi örnek dosyalarından alınmış GERÇEK renderlar
 * (edge-master/ornekler/*.png), WebP'ye çevrildi. Stok görsel yok.
 *
 * YAZILMAYANLAR:
 *   - Fiyat, satın alma, indirme bağlantısı: ürün geliştirme aşamasında,
 *     dağıtımı yok (PROJE.md "Hesaplar / sunucular: yok"). Uydurulmadı.
 *   - Başka firmaların program adları: ürünün kendi kuralı bunları metinden
 *     çıkarmak (CHANGELOG 0.22.0 "program adları kaldırıldı"), sayfada da
 *     yazılmadı; yetenek anlatıldı, kıyas yapılmadı.
 *   - Henüz yapılmamış işler (render motoru bağlama dışındaki açık maddeler,
 *     kod imzalı kurucu) "var" gibi anlatılmadı; "Sırada ne var" bölümünde.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const KOK = process.cwd();
const SLUG = "edge-master";
const URL_YOL = `/${SLUG}`;
const SURUM = "0.22.0";
const SURUM_TARIHI = "18 Aralık 2026";

/** Sayfadaki görseller — programın kendi örnek dosyalarının render çıktıları. */
const gorsel = (ad, alt, altyazi, h = 579) => `
<figure>
  <img src="/media/edge-master/${ad}-960.webp" srcset="/media/edge-master/${ad}-640.webp 640w, /media/edge-master/${ad}-960.webp 960w" sizes="(min-width: 860px) 800px, 100vw" alt="${alt}" width="960" height="${h}" loading="lazy" decoding="async" />
  <figcaption>${altyazi}</figcaption>
</figure>`;

/** Programın kendi arayüzünden alınmış ekran görüntüleri (1280x800 -> 960x600). */
const ekran = (ad, alt, altyazi) => `
<figure class="em-ekran">
  <img src="/media/edge-master/${ad}-960.webp" srcset="/media/edge-master/${ad}-640.webp 640w, /media/edge-master/${ad}-960.webp 960w" sizes="(min-width: 860px) 800px, 100vw" alt="${alt}" width="960" height="600" loading="lazy" decoding="async" />
  <figcaption>${altyazi}</figcaption>
</figure>`;

/** Dar (dikey araç çubuğu) kırpması — gerçek boyutunda. */
const dikey = (ad, alt, altyazi) => `
<figure class="em-dikey">
  <img src="/media/edge-master/${ad}-164.webp" alt="${alt}" width="164" height="715" loading="lazy" decoding="async" />
  <figcaption>${altyazi}</figcaption>
</figure>`;

/** Araç tabloları — OZELLIKLER.md'deki tabloların birebir karşılığı. */
const tablo = (basliklar, satirlar) => `
<table>
  <thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join("")}</tr></thead>
  <tbody>
${satirlar.map((s) => `    <tr>${s.map((h) => `<td>${h}</td>`).join("")}</tr>`).join("\n")}
  </tbody>
</table>`;

const SSS = [
  [
    "Edge Master tam olarak ne yapıyor?",
    "İki işi bir arada yapıyor: plan çizer gibi kolay mimari modelleme (duvar, kapı, pencere, kolon, döşeme, çatı) ve köşe/yüz düzeyinde ince düzenleme — bir küpü hamur gibi yoğurabildiğiniz heykel fırçaları. İkisi arasında Tab ile geçiyorsunuz.",
  ],
  [
    "Başka bir programa ihtiyaç duyuyor mu?",
    "Hayır. Kendi başına çalışan bir masaüstü programı; geometriyi kendi Rust çekirdeği hesaplıyor, render penceresi de içinde. Modeli dışarı vermek isterseniz OBJ, STL ve GLB çıkışı var.",
  ],
  [
    "Elimde kat planı PDF'i var, işe yarar mı?",
    "Evet, en çok vakit kazandıran bölüm burası. PDF'i altlık olarak alıyor (vektör çizgileri ve yazıları okuyarak), bilinen bir ölçüyü iki tıkla verip ölçeği kuruyorsunuz, duvarları altlığın üstünden çiziyorsunuz. Plandaki \"P 140/180\" gibi doğrama yazılarına tıklayınca pencere ve kapılar kendiliğinden yerine konuyor.",
  ],
  [
    "Ölçüleri nasıl giriyorum?",
    "Hiçbir yere tıklamadan yazarak. <code>1200</code>, <code>1,2m</code>, <code>45cm</code>, <code>5'6\"</code>, <code>2400/3+50</code>, <code>3000;4000</code>, <code>48s</code> hepsi geçerli. İşlem bittikten sonra bile yeni ölçü yazarsanız son işlem o değerle yeniden yapılıyor.",
  ],
  [
    "Render için ayrı program açmak gerekir mi?",
    "Gerekmiyor. Render penceresi modelin yanında açılıyor; model değiştiğinde render kendiliğinden yenileniyor ve yalnız değişen nesneler yeniden hesaplanıyor. Kamera iki tarafta da aynı anda hareket ediyor.",
  ],
  [
    "Program hangi teknolojiyle yazıldı?",
    "Geometri çekirdeği saf Rust; tarayıcı tarafına WebAssembly ile bağlanıyor, arayüz TypeScript ve three.js, masaüstü kabuğu Tauri 2. Geometri tek yerde yaşadığı için arayüz ile hesap birbirine karışmıyor.",
  ],
  [
    "Satın alınabiliyor mu?",
    "Şu an hayır. Edge Master geliştirme aşamasında; sürüm 0.22.0 ile kendi bilgisayarımda kurulu ve gerçek projelerde deneniyor. Dağıtım kararı verildiğinde bu sayfada duyurulacak.",
  ],
];

const GOVDE = `
<p><strong>Edge Master</strong>, kendi geliştirdiğim bir 3B çizim ve modelleme programı. Tek cümleyle: <em>plan çizer gibi kolay mimari modelleme ile köşe ve yüz düzeyinde ince heykel çalışmasını aynı pencerede birleştiriyor.</em> Bir binayı duvar duvar kurabiliyor, sonra aynı sahnede bir yüzeyi hamur gibi yoğurabiliyorsunuz.</p>

<p>Bu sayfada programın bütün bölümlerini, araçlarını ve kısayollarını topladım. Sürüm <strong>${SURUM}</strong> (${SURUM_TARIHI}) esas alındı.</p>

${gorsel("kat-plani-render", "Edge Master ile çizilip programın içinde render alınmış tefrişli kat planı", "Programın içinde çizilen kat planının yine programın içinde alınmış akşam render'ı. Tefriş, zemin kaplaması ve ışıklar sahnenin kendisinden.", 1200)}

<h2>İki mod, tek program</h2>

<p>Üst çubuktaki anahtar (ya da <kbd>Tab</kbd>) iki çalışma kipi arasında geçiş yapar. Vurgu rengi de değişir, böylece hangi kipte olduğunuzu ekrana bakmadan bilirsiniz:</p>

<ul>
  <li><strong>Mimari (turkuaz):</strong> duvar, kapı, pencere, kolon, döşeme, çatı — ölçüyle çalışan akıllı nesneler.</li>
  <li><strong>Hamur (mercan):</strong> köşe, kenar ve yüz düzeyinde serbest biçimlendirme; 11 heykel fırçası, simetri, maske.</li>
</ul>

${ekran("em-arayuz", "Edge Master arayüzü: üstte yatay menü çubuğu, solda dikey mimari araç çubuğu, sağda hiyerarşi ve özellik paneli", "Programın genel arayüzü. Üstte yatay menüler (Dosya, Düzen, Görünüm, Ekle, Mimari, Model, Yardım) ve mod anahtarı; solda dikey araç çubuğu; sağda hiyerarşi ile özellik paneli; altta durum çubuğu ve ölçü kutusu. Sahne, programın kendi örnek kat planı.")}

<h2>Mimari mod: akıllı nesneler</h2>

<p>Duvar, kolon, döşeme ve çatı <strong>parametreli</strong> nesnelerdir. Ölçü değiştiğinde çekirdek bunları yeniden kurar: komşu duvarlar gönyeyle birleşir, döşeme ve çatı duvarları izler. Elle bir köşeyi oynatırsanız nesne düz modele döner — yani istediğiniz an parametrik yapının dışına çıkabilirsiniz.</p>

${dikey("em-arac-cubugu", "Edge Master'ın dikey mimari araç çubuğu: seçim, plandan model ve yapı başlıkları altında araçlar", "Dikey araç çubuğu başlıklara ayrılır: Seçim, Plandan model, Yapı, Çizim, Dönüştür, Katı. Her satırda kısayol harfi yazılı.")}

${tablo(
  ["Araç", "Tuş", "Ne yapar"],
  [
    ["Duvar", "W", "Zincir çizim; ilk noktaya tıklayınca kapanır. İlk tıktan önce <code>20;270</code> yazarak kalınlık ve yükseklik verilir. Tab ile hizalama (merkez / sol / sağ), ↑ kavisli, ↓ düz. Köşeler gönye, T birleşimleri kendiliğinden."],
    ["Kapı", "D", "Duvara tıkla, sonra açılış yönüne tıkla. <code>90;210</code> genişlik;yükseklik. Tek / çift / sürgü / cam sürme kanat, kasa, pervaz, kol."],
    ["Pencere", "N", "Duvara tek tık. <code>120;120;90</code> genişlik;yükseklik;parapet. Tek / çift / sürgü / sabit, mermer denizlik, cam."],
    ["Kolon", "Y", "Aynı yere iki tık: duvara hizalı kolon (Tab ile 9 tutma noktası, <code>30x50</code>). Çok tık: perde kolon."],
    ["Duvar Kes", "X", "İki tık ya da uzunluk yazarak duvarda boşluk açar; kesime denk gelen açıklıklar gider."],
    ["Düzenle", "J", "Köşeyi sürükle (bağlı duvarlar izler), duvarı dik kaydır, kapı ve pencereyi kaydır ya da kenarından boyutlandır; sürüklerken ölçü yazılabilir."],
    ["Balkon / teras", "—", "Dış duvara dışarıdan tıkla: döşeme ve üç kenarda korkuluk tek seferde. <code>300;120</code> genişlik;derinlik; Tab ile korkuluk tipi (cam / dikme / yatay / yok)."],
  ],
)}

<p><strong>Sığmayan doğramayı program söyler.</strong> Duvarda yer yoksa önizlemede "⚠ en çok X sığıyor" yazar; tıkladığınızda açıklık en yakın boş yere kayar ve sığan genişliğe iner, bildirim istenen ve konan ölçüyü birlikte gösterir. Yanlış olduysa tek geri alma yeter.</p>

<h3>Çizim ve biçimlendirme araçları</h3>

${tablo(
  ["Araç", "Tuş", "Ne yapar"],
  [
    ["Çizgi", "L", "Kapanan çizgi yüz olur; bir yüzün iki kenarı arasına çizilen çizgi yüzü böler."],
    ["Dikdörtgen", "R", "Yüze çizilirse yüze gömülür, sonra it/çek ile oyuk olur. Altın oran ve kare ipucu."],
    ["Daire / Çokgen", "C", "Kenar sayısı <code>48s</code> gibi yazılarak verilir."],
    ["Yay", "A", "İki nokta ve şişkinlik; yarım daireye yakalanır."],
    ["İt / Çek", "P", "Yüzü çeker, içeri iterken oyuk açar; başka geometriye hizalanır. Ctrl ile yeni duvar."],
    ["İçe Ötele", "I", "Kenarlardan eşit pay: çerçeve, kasa."],
    ["Tornala", "V", "Profil yüzüne tıkla, ekseni ver: vazo, kolon, kubbe, kemer. <code>270</code> açı, <code>48s</code> parça sayısı."],
    ["Halka Kes", "Ctrl+R", "Kenara dik halka; teker ya da + / − ile kesik sayısı."],
    ["İzle (Follow Me)", "—", "Profili yüz çevresi ya da kenar zinciri boyunca süpürür, canlı önizlemeli."],
    ["Taşı / Döndür / Ölçekle", "M / Q / S", "Ctrl ile kopya; <code>5x</code> dizi, <code>/4</code> araya böl; döndürmede 15° yapışma; ölçeklemede eksen başına <code>1;2;1</code>."],
    ["Silgi", "E", "Kenarın üstünden geçince siler ve düz yüzleri birleştirir; Shift+tık yüz siler."],
    ["Boya / Ölç", "K / T", "14 renk paleti, damlalık; X/Y/Z bileşenli ölçü ekranda kalır ve panoya kopyalanır."],
  ],
)}

${ekran("em-mimari-menu", "Edge Master Mimari menüsü açık: duvar, kapı, pencere, kolon, döşeme, çatı modelleri ve metraj komutları", "Yatay menüdeki <strong>Mimari</strong> başlığı: duvar çiz, kapı, pencere, kolon, duvar kes, döşeme, üst döşeme, 19 tip çatı, köşelere kolon, metraj, oda etiketleri, cam balkon, merdiven, korkuluk, kiriş.")}

<h2>Plandan model: PDF'ten binaya</h2>

<p>En çok zaman kazandıran bölüm bu. Elinizdeki kat planından modele geçiş altı adımda tamamlanıyor:</p>

<ol>
  <li><strong>Plan içe aktar.</strong> PDF, JPG / PNG ya da DXF. PDF'te vektör çizgiler yakalanır, sayfa resmi soluk arka plan olur, yazılar okunur ve saklanır. İçe alınınca görünüm üstten sığar.</li>
  <li><strong>Altlığa ölçek ver.</strong> Bilinen bir ölçünün iki ucuna tıklayıp gerçek uzunluğu yazarsınız (<code>556cm</code>, <code>5,56m</code>). Görünür bütün altlıklar birlikte ölçeklenir.</li>
  <li><strong>Planı ayır.</strong> Aynı sayfadaki planlardan birini iki köşeyle kutularsınız; çizgisi, yazısı ve resmiyle ayrı bir altlık olur.</li>
  <li><strong>Altlığı taşı.</strong> Taban noktasından hedefe. Çizim katı seçiliyse altlık o katın kotuna iner — kat planlarını üst üste koymak için.</li>
  <li><strong>Yazıdan doğrama.</strong> Plandaki <code>P 140/180</code> (pencere), <code>K 90/210</code> (kapı), <code>SK 200/250</code> (cam sürme), <code>PK 90/220</code> (balkon kapısı) yazısına tıklarsınız; en yakın duvara konur. Parapet, pencere üst kotundan hesaplanır. <code>K1 25/50</code> gibi kiriş yazıları elenir.</li>
  <li><strong>Katı üste kopyala.</strong> Çizim katının duvar, kolon, döşeme, merdiven ve doğramalarını bir üst kata kopyalar, kat yoksa açar, merdiven boşluğunu açar.</li>
</ol>

<p>"Plandaki bütün doğramalar" tek adımda hepsini koyar ve özet verir: kondu, daraltıldı, zaten vardı, duvar yok. Altlık işlemlerinin kendi geri alması var; altlıklar sahne dosyasına resmi ve yazısıyla kaydedilir.</p>

${gorsel("vaziyet-plani", "Edge Master ile hazırlanmış 20 bloklu vaziyet planı render'ı", "20 bloktan oluşan bir vaziyet planı — arazi, yollar ve yaya aksıyla birlikte programın içinde kuruldu.")}

<h2>Döşeme, çatı ve metraj</h2>

<ul>
  <li><strong>Döşeme ve üst döşeme:</strong> bina başına plaka, aç/kapa.</li>
  <li><strong>19 çatı modeli:</strong> kırma, vadili kırma, beşik, kutu beşik, tek eğim, kelebek, mansart, gambrel, tuzluk, yarım kırma, piramit, altıgen, çapraz kırma, kesişen kırma, birleşik, sundurma, Hollanda beşiği, teras ve özel. Saçak 40/50/60 cm ve eğim binanın açıklığına göre kendiliğinden gelir; mahya en çok 4,5 m.</li>
  <li><strong>Seçili yüzden çatı</strong> ve <strong>köşelere kolon</strong> tek komutla.</li>
  <li><strong>Metraj:</strong> duvar brüt / net / hacim (kalınlığa göre ayrı), kapı-pencere çizelgesi, odalar, döşeme, çatı plan ve yüzey alanı, kolon. CSV olarak kaydedilir ya da panoya kopyalanır.</li>
  <li><strong>Oda etiketleri:</strong> kapalı odalar alanlarıyla etiketlenir.</li>
</ul>

<h2>İç mimari modülleri</h2>

<p>Programın içinde, ayrı pencereler olarak çalışan hazır kütüphaneler var:</p>

<ul>
  <li><strong>Tefriş kütüphanesi</strong> (<kbd>Shift+T</kbd>): 25 türde 150 mobilya. Tıkla ya da sürükle; duvara yaklaşınca sırtını yaslar, <kbd>R</kbd> ile döner. Duvar ve kolonla arasında her zaman 3 cm boşluk kalır, tefrişler birbirine girmez, yer yoksa bırakılmaz.</li>
  <li><strong>Floor Studio</strong> (<kbd>Shift+L</kbd>): seçili döşemeyi parke, karo, balıksırtı gibi 13 desenle gerçek parçalara böler. Derz, kalınlık, açı, varyasyon ve malzeme ayarlanır; duvar ve kolon altları kesilir; metraj ve kutu sayısı çıkar.</li>
  <li><strong>Ramp Studio:</strong> 50 hazır rampa — engelli erişimi (L / U / Z dönüşlü, sahanlıklı), otopark (düz, kavisli, spiral, helis) ve mimari rampalar. Ölçüler ve eğim eşzamanlı; korkuluk, yan duvar, bordür, kaymaz şerit, derz.</li>
  <li><strong>SurfaceFun:</strong> arazide tıklayarak çizilen alanı düzleştirme (çevresi şevli), eğimli düzlem, it/çek, yumuşatma, kaplama ve delik; sıklaştırma, denetle / onar.</li>
  <li><strong>Garden Wall:</strong> 13 duvar karakteri, eğimde basamaklı bahçe duvarı; babalar, harpuşta, üst profil, iki tıkla kapı aralığı ve 6 hazır bahçe kapısı.</li>
  <li><strong>Cam balkon:</strong> seçili korkuluk / parapet duvarlarının üstüne katlanır cam doğrama; köşelerde doğramalar üst üste binmez.</li>
  <li><strong>Kumaş simülasyonu</strong> (<kbd>Shift+C</kbd>): masa örtüsü, battaniye, branda, vakum, perde, bayrak. Sahnede canlı çalışır, nesne taşınınca uyum sağlar, "Pişir" ile kalıcı nesneye dönüşür.</li>
</ul>

<h2>Hamur modu: köşeden yüze serbest biçim</h2>

<p>Mimari kutuyu <strong>"Hamura çevir"</strong> ile şeklini bozmadan sıklaştırırsınız; o andan sonra yüzey yoğrulabilir hâle gelir.</p>

${tablo(
  ["Fırça", "Tuş", "Ne yapar"],
  [
    ["Tut-Çek", "G", "Hamuru tutar ve çeker."],
    ["Çiz", "D", "Kabartarak çizer (Ctrl ile oyar)."],
    ["Şişir", "U", "Balon gibi şişirir (Ctrl ile söndürür)."],
    ["Yumuşat", "H", "Pürüz alır."],
    ["Düzle", "F", "Ortalama düzleme yatırır."],
    ["Sıkıştır", "N", "Keskin sırt oluşturur."],
    ["Kırış", "X", "İnce oluk açar (Ctrl ile sırt)."],
    ["Çıkar", "E", "Seçili yüzleri normal yönünde çıkarır."],
    ["Maske", "Y", "Boyanan yeri kilitler (Alt+Y temizler, Ctrl+Alt+Y tersler)."],
    ["Köşe boyası", "P", "Yüzeye renk sürer."],
    ["Bıçak", "J", "Kenardan kenara tıklayarak yüzü böler."],
  ],
)}

<p>Fırça yarıçapı ekran pikseli olarak tutulur (<kbd>[</kbd> <kbd>]</kbd> ya da Ctrl+teker), gücü Shift+teker ile değişir; simetri X / Y / Z. Fırça ucu yumuşak, sert, düz, gürültü ya da çizgili olabilir. Ayrıca pürüzsüz böl (Catmull-Clark), düz böl, yeniden örgüle, delikleri doldur, köprü, kenar pahı ve <strong>değiştiriciler</strong> (ayna, böl, yumuşat, dizi, kalınlık, yeniden örgü) var — hepsi canlı, modeli bozmadan; "Ağa işle" ile kalıcı olur.</p>

${ekran("em-hamur-modu", "Edge Master hamur modu: sol çubukta heykel fırçaları, arayüz mercan rengine dönmüş", "<kbd>Tab</kbd> ile Hamur moduna geçince vurgu rengi mercana döner ve sol dikey çubuk heykel fırçalarına dönüşür: Tut-Çek, Çiz, Şişir, Yumuşat, Düzle, Sıkıştır, Kırış, Maske, Köşe boyası. Üstteki seçim düğmeleri köşe / kenar / yüz / nesne seçimidir.")}

${gorsel("akiskan-cephe", "Edge Master'ın hamur modunda biçimlendirilmiş akışkan ahşap cephe kaplaması", "Mimari kütlenin üstüne hamur modunda biçimlendirilmiş akışkan cephe kaplaması. İki mod aynı sahnede.")}

<h2>Render modelin yanında</h2>

<p>Üst çubuktaki turuncu <strong>Render</strong> düğmesi (ya da <kbd>Shift+R</kbd>) render penceresini modelin yanında açar. Varsayılanı "yana yerleştir": model solda, render sağda.</p>

<ul>
  <li>Model değiştiğinde render yarım saniye sonra kendiliğinden yenilenir ve yalnız değişen nesneler yeniden hesaplanır.</li>
  <li>Kamera iki yönlü bağlı: render penceresinde gezindiğinizde model tarafı da döner.</li>
  <li>Malzemeler adlarıyla gider — duvar sıvası, PVC doğrama, cam, ahşap kapı, metal kol, mermer denizlik, kiremit, saçak altı, beton döşeme ve kolon.</li>
  <li>Işık ruh hâlleri, tek tıkla güzelleştirme, malzeme sihirbazı, sunum çıktısı ve ekran kartı belleği yetmediğinde hafif kip.</li>
  <li>Pakette 10 gökyüzü ortamı (HDRI) hazır gelir; çıktı PNG ya da JPG.</li>
  <li>Sağ kenardaki sekmeler işi bölümlere ayırır: <strong>Işık, Malzeme, Kütüphane, Kamera, Kalite, Renk, Detay, Karıştır</strong> ve Ayarlar.</li>
  <li>Kalite kademeli: düşükte hızlı bakarsınız, "net olana kadar" bırakınca görüntü oturana dek hesaplamayı sürdürür; <strong>Akıllı Denetim</strong> ışık ve pozu kendi dengeler.</li>
  <li>Hazır ayarlar (iç mekân, dış mekân gündüz, showroom, bulutlu sabah) tek tıkla sahneyi kurar.</li>
</ul>

${ekran("em-render-fun", "Edge Master'da render penceresi modelin sağ yanında açık, canlı önizleme ile", "Render penceresi modelin yanında: solda model, sağda canlı render. Sağ kenardaki sekmeler Işık, Malzeme, Kütüphane, Kamera, Kalite, Renk, Detay, Karıştır ve Ayarlar; altta Akıllı Denetim, ışık ruh hâlleri (gündüz, bulutlu, gün batımı, gece) ve kalite kademeleri.")}

<h2>Ölçü kutusu: yazdığınız şey olur</h2>

<p>Program ölçüyü hiçbir yere tıklamadan, doğrudan yazarak alır. Kabul ettiği biçimler:</p>

<p><code>1200</code> · <code>1,2m</code> · <code>45cm</code> · <code>12"</code> · <code>5'6"</code> · <code>2m 30cm</code> · <code>2400/3+50</code> · <code>(2400-100)/2</code> · <code>3000;4000</code> · <code>4m x 3m</code> · <code>48s</code></p>

<p>Burada başka yerde pek görmediğim dört kolaylık var:</p>

<ul>
  <li><strong>Bitmiş işlemi düzeltme:</strong> it/çek bittikten sonra yeni bir ölçü yazarsanız son işlem o değerle yeniden yapılır.</li>
  <li><strong>Dizi kopya:</strong> kopyaladıktan sonra <code>5x</code> beş kopya, <code>/4</code> araya dört eşit bölüm koyar.</li>
  <li><strong>Panelden boyutlandırma:</strong> nesnenin X/Y/Z kutusuna ölçü yazınca tam o ölçüye gelir (Shift+Enter oranlı).</li>
  <li><strong>Köşe konumu:</strong> tek köşe seçiliyken X/Y/Z koordinatı yazılabilir.</li>
</ul>

<p>Birimler mm, cm, m, inç ve feet; ondalık ayırıcı virgül. Fareyi bir kenarın üstüne götürdüğünüzde uzunluğu, bir yüzün üstünde alanı, nesnenin üstünde boyutları görünür.</p>

<h2>Görünüm, pencere düzeni ve kamera</h2>

<ul>
  <li><strong>1, 2 ya da 4 pencere:</strong> dörtlü düzen Üst, Ön, Sağ ve Perspektif. <kbd>Ctrl+Boşluk</kbd> etkin pencereyi büyütür.</li>
  <li><strong>Altı görünüm modu:</strong> gölgeli, gölgeli + tel, beyaz maket, hamur ışığı, röntgen, tel kafes (<kbd>Alt+1…6</kbd>).</li>
  <li><strong>Kareli defter ızgara:</strong> defter / çizgi / nokta biçimi, kare boyu 1 mm – 1 m, kalın çizgi aralığı, belirginlik. Her pencere kendi düzleminde çizer; uzaklaştıkça incelir, titremez.</li>
  <li><strong>Görüş açısı</strong> (<kbd>Z</kbd>): değer yazarak (10, 25, 30°) ya da sürükleyerek; dar odalarda geniş bakış. Render aynı açıyla çizer.</li>
  <li><strong>Kamera yer imleri:</strong> <kbd>Ctrl+Shift+1…4</kbd> kaydeder, <kbd>Ctrl+1…4</kbd> döner; dosyayla birlikte saklanır.</li>
  <li><strong>Yalnız seçili</strong> (<kbd>/</kbd>) izole eder; görünüm geçmişinde <kbd>Alt+Z</kbd> ile ileri geri gidilir.</li>
</ul>

${ekran("em-gorunum-menu", "Edge Master Görünüm menüsü: pencere düzenleri, altı görünüm modu, standart görünüşler ve kamera yer imleri", "<strong>Görünüm</strong> menüsü: tek / iki / dört pencere, altı görünüm modu (<kbd>Alt+1…6</kbd>), standart görünüşler ve kamera yer imleri.")}
${ekran("em-dort-pencere", "Edge Master dört pencere düzeni: üst, ön, sağ ve perspektif görünüşler aynı anda", "Dört pencere düzeni (<kbd>Alt+W</kbd>): Üst, Ön, Sağ ve Perspektif aynı anda. Her pencerenin kendi görünüm modu ve kendi ızgarası var.")}

<h2>Katı işlemleri, dizi ve hiyerarşi</h2>

<ul>
  <li><strong>Boolean:</strong> birleştir, çıkar, kesiştir, kırp, böl. Kesicinin üzerine gelince sonuç sahnede canlı görünür; kapalı katı olmayan nesnenin açık kenarları kırmızı işaretlenir ve tek tuşla onarılır. <strong>Canlı bağ</strong> ile kesici taşındıkça sonuç güncellenir.</li>
  <li><strong>Dizi</strong> (<kbd>Ctrl+Shift+A</kbd>): doğrusal (adet ve X/Y/Z aralığı), dairesel (adet, toplam açı, eksen; merkez olarak başka bir nesne seçilebilir — masanın çevresine sandalye) ve ızgara (<code>5;2;1</code>). Değer değiştikçe canlı önizleme.</li>
  <li><strong>Hiyerarşi paneli:</strong> sahne → tür klasörleri (duvarlar, kolonlar, döşemeler, çatılar, nesneler) → nesneler; seçili duvarın altında kapı ve pencereleri. Göz ve kilit simgeleri, çift tıkla ad, sağ tık menüsü, arama.</li>
  <li><strong>Gruplar</strong> (<kbd>Ctrl+G</kbd>): iç içe olabilir ("Zemin kat/Duvarlar"), toplu gizlenir, kilitlenir, dağıtılır.</li>
  <li><strong>Kılavuz çizgileri:</strong> kenara paralel ya da iki noktadan geçen kılavuzlar; bütün araçlar kılavuza, kesişimine ve noktasına yakalanır.</li>
  <li><strong>Son işlemi ayarla</strong> paneli: yumuşat, böl, kaynakla, aynala değerleri sonradan kaydırılarak değişir — tek geçmiş adımı olarak.</li>
</ul>

${ekran("em-model-menu", "Edge Master Model menüsü: dizi, tornala, hamura çevir, pürüzsüz böl, aynalama, boya kovası ve kumaş simülasyonu", "<strong>Model</strong> menüsü: dizi, tornala, hamura çevir, pürüzsüz böl (Catmull-Clark), yumuşat, üç eksende aynalama, boya kovası, iskelet ve kumaş simülasyonu.")}

${gorsel("bina-on-gorunus", "Edge Master ile modellenmiş bodrum + zemin + 1 katlı bina tipi", "Bodrum, zemin ve normal kattan oluşan bir bina tipi; duvar, doğrama ve çatı akıllı nesnelerle kuruldu.")}

<h2>Dosya, dışa aktarma ve güvenlik ağı</h2>

<ul>
  <li><strong>.edge sahne dosyası:</strong> ayarlar, kamera yer imleri ve pencere düzeni dahil; çift tıkla açılır.</li>
  <li><strong>Dışa aktar</strong> (<kbd>Ctrl+E</kbd>): tek pencereden PNG, JPG, GLB, OBJ, STL. Görüntü çıkışı 1K / 2K / 4K / 8K, oran ve arka plan seçimiyle; görünüm hedef çözünürlükte karo karo yeniden çizilir, ekran görüntüsü büyütülmez.</li>
  <li><strong>GLB:</strong> metre ve Y yukarı; gruplar düğüm hiyerarşisi, renkler ve cam korunur — oyun motorlarında ve web görüntüleyicilerde açılır.</li>
  <li><strong>20 saniyede bir otomatik yedek;</strong> karşılama ekranında "Kaldığın yerden" ile devam.</li>
  <li><strong>Kayıt önce geçici dosyaya yazılır:</strong> işlem yarıda kesilirse eski dosya bozulmaz.</li>
  <li><strong>80 adım geri alma</strong> ve tıklanabilir geçmiş listesi.</li>
</ul>

<h2>Kullanım kılavuzu (PDF)</h2>

<p>Programın bütün bölümlerini, araçlarını ve kısayollarını anlatan kılavuzu iki dilde hazırladım. İkisi de A4, yazdırmaya uygun ve 13 bölümden oluşuyor; sonunda tam kısayol cetveli var.</p>

<ul class="kilavuz-indir">
  <li><a href="/media/edge-master/edge-master-kullanim-kilavuzu-tr.pdf" download><strong>Türkçe Kullanım Kılavuzu (PDF)</strong></a> — sürüm ${SURUM}, 13 bölüm, kısayol cetveli</li>
  <li><a href="/media/edge-master/edge-master-kullanim-kilavuzu-en.pdf" download><strong>English User Manual (PDF)</strong></a> — version ${SURUM}, 13 chapters, shortcut reference</li>
</ul>

<p class="kilavuz-not">İngilizce kılavuzda anlatım İngilizce, ama ekranda görünen düğme ve menü adları Türkçe hâliyle tırnak içinde veriliyor — örneğin <em>Wall ("Duvar")</em>. Programın arayüzü Türkçe olduğu için olmayan bir İngilizce arayüz varmış gibi yazmadım.</p>

<h2>Yardım merkezi</h2>

<p>Program öğrenme yükünü azaltmak için <kbd>F1</kbd>'de bir yardım merkezi var: ne yapmak istediğinizi yazarsınız, araç ve komutlar çıkar. "Oraya git" menüyü açıp ilgili satırı yanıp sönerek gösterir (gerekirse modu değiştirir), "Çalıştır" ise işi doğrudan yapar. Ayrıca <kbd>Ctrl+K</kbd> komut paleti ve durum çubuğunda adım adım ipucu bulunur.</p>

${ekran("em-yardim-merkezi", "Edge Master yardım merkezi: ne yapmak istediğini yaz, araç ve komutlar listelensin", "<kbd>F1</kbd> yardım merkezi: soldaki listeden konuyu seçersiniz, sağda adım adım anlatım çıkar; mavi bağlantı o komutun menüdeki yerini gösterir.")}

<h2>Perde arkası: nasıl yazıldı?</h2>

<p>Geometri tek yerde, <strong>saf Rust çekirdekte</strong> yaşıyor: üçgenleme, it/çek, tornalama, boolean, Catmull-Clark bölme, heykel fırçaları. Çekirdek WebAssembly ile arayüze bağlanıyor — araya IPC girmiyor, bu yüzden fırça vuruşu akıcı. Arayüz TypeScript ve three.js; masaüstü kabuğu Tauri 2, Rust tarafı orada yalnız dosya işlerini yapıyor.</p>

<p>Bu ayrım pratikte şuna yarıyor: aynı çekirdek hem masaüstünde hem tarayıcıda aynı sonucu veriyor ve geometriyle ilgili her değişiklik önce Rust testlerinden geçiyor.</p>

<h2>Sırada ne var?</h2>

<p>Program geliştirme aşamasında ve açık işleri belgelerinde yazılı: gruplar ve katmanların derinleştirilmesi, malzeme dokuları (şu an düz renk), bıçak aracı ve kenar pahlama, fırça başına dinamik yoğunlaştırma, kod imzalı kurucu. Bunlar bitmediği için "var" diye yazmıyorum; bittiğinde bu sayfa güncellenecek.</p>

<h2>Sık sorulan sorular</h2>

${SSS.map(([s, c]) => `<h3>${s}</h3>\n<p>${c}</p>`).join("\n\n")}

<p>Edge Master hakkında sorunuz olursa ya da programı görmek isterseniz <a href="/iletisim/">iletişim sayfasından</a> yazabilirsiniz. 3B tarafında birebir çalışmak isteyenler için <a href="/sketchup-ozel-ders">özel ders</a> sayfası, mimari görselleştirme yaklaşımım için <a href="/3d-render-nasil-alinir-mimari-gorsellestirme-rehberi.html">3D render rehberi</a> duruyor.</p>
`;

/* ---------------------------------------------------------------- */

const kelime = GOVDE.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const TAM_URL = `https://www.ufuksen.com${URL_YOL}`;

/**
 * Şema: SoftwareApplication + FAQPage + BreadcrumbList.
 * offers / aggregateRating YOK — ürün satışta değil, değerlendirme verisi yok.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${TAM_URL}#yazilim`,
      name: "Edge Master",
      applicationCategory: "DesignApplication",
      operatingSystem: "Windows",
      softwareVersion: SURUM,
      description:
        "Mimari modelleme ile köşe ve yüz düzeyinde serbest biçimlendirmeyi tek pencerede birleştiren 3B çizim programı. Rust çekirdek, WebAssembly, three.js ve Tauri 2 ile yazıldı.",
      author: { "@type": "Person", name: "Ufuk Şen", url: "https://www.ufuksen.com/ufuk-sen-kimdir" },
      url: TAM_URL,
      inLanguage: "tr-TR",
    },
    {
      "@type": "FAQPage",
      "@id": `${TAM_URL}#sss`,
      mainEntity: SSS.map(([s, c]) => ({
        "@type": "Question",
        name: s,
        acceptedAnswer: { "@type": "Answer", text: c.replace(/<[^>]+>/g, "") },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${TAM_URL}#yol`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana sayfa", item: "https://www.ufuksen.com/" },
        { "@type": "ListItem", position: 2, name: "Edge Master", item: TAM_URL },
      ],
    },
  ],
};

const kayit = {
  legacyId: 90060,
  slug: SLUG,
  legacyUrl: URL_YOL,
  url: URL_YOL,
  title: "Edge Master",
  excerpt:
    "Mimari modelleme ile köşe ve yüz düzeyinde serbest biçimlendirmeyi tek pencerede birleştiren, kendi geliştirdiğim 3B çizim programı.",
  contentHtml: GOVDE.trim(),
  publishedAt: "2026-12-18 10:00:00",
  modifiedAt: "2026-12-18 10:00:00",
  status: "publish",
  featuredImage: {
    legacyUrl: "/media/edge-master/kat-plani-render-960.webp",
    localPath: "/media/edge-master/kat-plani-render-960.webp",
    alt: "Edge Master ile çizilip programın içinde render alınmış tefrişli kat planı",
    width: 960,
    height: 1200,
    mimeType: "image/webp",
  },
  inlineMedia: [],
  embeds: [],
  seo: {
    title: "Edge Master — Mimari ve Serbest Biçim 3B Çizim Programı",
    description:
      "Edge Master: plan çizer gibi kolay mimari modelleme, köşe ve yüz düzeyinde heykel fırçaları, PDF plandan model, içinde render. Bütün araçlar ve kısayollar.",
    focusKeyword: "edge master",
    canonicalUrl: TAM_URL,
    ogImage: "/media/edge-master/kat-plani-render-960.webp",
    noindex: false,
  },
  jsonLd,
  readingMinutes: Math.max(1, Math.round(kelime / 200)),
  migrationChecksum: crypto.createHash("sha256").update(GOVDE.trim(), "utf8").digest("hex"),
};

fs.writeFileSync(
  path.join(KOK, "src", "content", "pages", `${SLUG}.json`),
  JSON.stringify(kayit, null, 2) + "\n",
  "utf8",
);

const say = (d) => (GOVDE.match(d) ?? []).length;
console.log(`sayfa        : ${URL_YOL}`);
console.log(`kelime       : ${kelime} | okuma ${kayit.readingMinutes} dk`);
console.log(`H2 / H3      : ${say(/<h2/g)} / ${say(/<h3/g)}`);
console.log(`tablo / satır: ${say(/<table/g)} / ${say(/<tr>/g)}`);
console.log(`görsel       : ${say(/<img /g)} | SSS: ${SSS.length}`);
console.log(`başlık/açık. : ${kayit.seo.title.length} / ${kayit.seo.description.length} krk`);
console.log(`fiyat geçiyor mu: ${/\d[\d.]*\s*(TL|₺|\$)/.test(GOVDE)}`);
