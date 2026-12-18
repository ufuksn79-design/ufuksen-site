/**
 * Edge Master kullanım kılavuzu — Türkçe + İngilizce PDF üretir.
 *
 * Kullanıcı (18 Aralık 2026): "Türkçe - İngilizce Kullanım Klavuzuna kadar
 * hazırlayalım ekleyelim siteden indirsinler."
 *
 * KAYNAK: claudes/edge-master/docs/OZELLIKLER.md, PROJE.md, MIMARI.md,
 * CHANGELOG.md — bütün araçlar, kısayollar ve davranışlar oradan alındı.
 *
 * İNGİLİZCE SÜRÜM NOTU: programın arayüzü Türkçe (PROJE.md "Arayüz metinleri
 * Türkçe"). Bu yüzden İngilizce kılavuzda anlatım İngilizce, ama ekranda
 * görünen düğme ve menü adları Türkçe hâliyle, tırnak içinde verildi —
 * olmayan bir İngilizce arayüz varmış gibi yazmamak için.
 *
 * ÜRETİM: HTML + yazdırma CSS'i → Chrome başsız "--print-to-pdf".
 *   node scripts/content/edge-master-kilavuz.mjs
 * Çıktı: public/media/edge-master/edge-master-kullanim-kilavuzu-{tr,en}.pdf
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const KOK = process.cwd();
const CIKTI = path.join(KOK, "public", "media", "edge-master");
const GECICI = path.join(
  process.env.TEMP ?? process.env.TMP ?? ".",
  "edge-master-kilavuz",
);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SURUM = "0.22.0";

/* ---------------------------------------------------------------- */
/* Ortak yazdırma biçimi                                             */
/* ---------------------------------------------------------------- */

const STIL = `
  @page { size: A4; margin: 18mm 16mm 20mm; }
  * { box-sizing: border-box; }
  body {
    font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    font-size: 10.5pt; line-height: 1.55; color: #1b1d21; margin: 0;
  }
  h1 { font-size: 26pt; margin: 0 0 4pt; letter-spacing: -0.4pt; }
  h2 {
    font-size: 14pt; margin: 20pt 0 6pt; padding-bottom: 3pt;
    border-bottom: 1.5pt solid #16b6a6; page-break-after: avoid;
  }
  h3 { font-size: 11.5pt; margin: 12pt 0 4pt; color: #0d7f74; page-break-after: avoid; }
  p, li { orphans: 3; widows: 3; }
  ul, ol { margin: 6pt 0 6pt 16pt; padding: 0; }
  li { margin: 2pt 0; }
  table { width: 100%; border-collapse: collapse; margin: 8pt 0 12pt; font-size: 9.5pt; }
  th, td { border: 0.6pt solid #cfd4da; padding: 4pt 6pt; text-align: left; vertical-align: top; }
  th { background: #eef7f6; font-weight: 600; }
  tr { page-break-inside: avoid; }
  code, kbd {
    font-family: "Cascadia Mono", Consolas, monospace; font-size: 9pt;
    background: #f1f3f5; border: 0.5pt solid #dde1e6; border-radius: 2pt; padding: 0 3pt;
  }
  .kapak { page-break-after: always; padding-top: 40mm; }
  .kapak .urun { font-size: 11pt; letter-spacing: 3pt; text-transform: uppercase; color: #0d7f74; }
  .kapak .alt { font-size: 13pt; color: #495057; margin-top: 6pt; }
  .kapak .kutu {
    margin-top: 28mm; border-left: 3pt solid #16b6a6; padding-left: 10pt;
    font-size: 10pt; color: #495057;
  }
  .not {
    background: #f7f9fa; border-left: 3pt solid #16b6a6;
    padding: 7pt 10pt; margin: 10pt 0; font-size: 9.8pt;
  }
  .icindekiler ol { columns: 2; column-gap: 14pt; }
  .bolum { page-break-before: always; }
`;

const belge = (dil, baslik, govde) => `<!doctype html>
<html lang="${dil}"><head><meta charset="utf-8"><title>${baslik}</title><style>${STIL}</style></head>
<body>${govde}</body></html>`;

const tablo = (basliklar, satirlar) =>
  `<table><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join("")}</tr></thead><tbody>` +
  satirlar.map((s) => `<tr>${s.map((h) => `<td>${h}</td>`).join("")}</tr>`).join("") +
  `</tbody></table>`;

/* ---------------------------------------------------------------- */
/* Ortak veri — iki dilde de aynı araçlar                            */
/* ---------------------------------------------------------------- */

/** Mimari akıllı nesneler: [tuş, tr, en] */
const AKILLI = [
  ["W", "<b>Duvar</b> — Zincir çizim; ilk noktaya tıklayınca kapanır. İlk tıktan önce <code>20;270</code> ile kalınlık;yükseklik verilir, sonra uzunluk yazılır. <kbd>Tab</kbd> hizalama (merkez / sol / sağ), <kbd>↑</kbd> kavisli, <kbd>↓</kbd> düz, <kbd>→</kbd>/<kbd>←</kbd> eksen kilidi. Köşeler gönye, T birleşimleri kendiliğinden.",
   "<b>Wall</b> (\"Duvar\") — Chain drawing; click the first point to close. Type <code>20;270</code> before the first click for thickness;height, then type each length. <kbd>Tab</kbd> switches alignment (centre / left / right), <kbd>↑</kbd> curved, <kbd>↓</kbd> straight, <kbd>→</kbd>/<kbd>←</kbd> axis lock. Corners are mitred and T-junctions are solved automatically."],
  ["D", "<b>Kapı</b> — Duvara tıkla, sonra açılış yönüne tıkla. <code>90;210</code> genişlik;yükseklik. Tek / çift / sürgü / cam sürme kanat, kasa, pervaz, kol.",
   "<b>Door</b> (\"Kapı\") — Click the wall, then click the swing side. <code>90;210</code> is width;height. Single, double, sliding or glass-sliding leaf, with frame, architrave and handle."],
  ["N", "<b>Pencere</b> — Duvara tek tık. <code>120;120;90</code> genişlik;yükseklik;parapet. Tek / çift / sürgü / sabit, mermer denizlik, cam.",
   "<b>Window</b> (\"Pencere\") — One click on the wall. <code>120;120;90</code> is width;height;sill height. Single, double, sliding or fixed, with a marble sill and glazing."],
  ["Y", "<b>Kolon</b> — Aynı yere iki tık: duvara hizalı kolon (<kbd>Tab</kbd> ile 9 tutma noktası, <kbd>Shift+Tab</kbd> 90°, <code>30x50</code>). Çok tık: perde kolon.",
   "<b>Column</b> (\"Kolon\") — Two clicks in the same spot: a column aligned to the wall (<kbd>Tab</kbd> cycles 9 grip points, <kbd>Shift+Tab</kbd> rotates 90°, <code>30x50</code> sets the section). Several clicks produce a shear wall."],
  ["X", "<b>Duvar Kes</b> — İki tık ya da uzunluk yazarak duvarda boşluk açar; kesime denk gelen açıklıklar gider.",
   "<b>Cut wall</b> (\"Duvar Kes\") — Two clicks, or a typed length, open a gap in the wall; openings inside the cut are removed."],
  ["J", "<b>Düzenle</b> — Köşe sürükle (bağlı duvarlar izler), duvarı dik kaydır, kapı/pencereyi kaydır ya da kenarından boyutlandır; sürüklerken ölçü yazılabilir.",
   "<b>Edit</b> (\"Düzenle\") — Drag a corner (connected walls follow), slide a wall perpendicular, move a door or window, or resize it from its edge; you can type a dimension while dragging."],
  ["—", "<b>Balkon / teras</b> — Dış duvara dışarıdan tıkla: döşeme ve üç kenarda korkuluk tek seferde. <code>300;120</code> genişlik;derinlik, <kbd>Shift</kbd> duvar boyu, <kbd>Tab</kbd> korkuluk tipi (cam / dikme / yatay / yok).",
   "<b>Balcony / terrace</b> — Click an exterior wall from outside: a slab plus railings on three sides in one step. <code>300;120</code> is width;depth, <kbd>Shift</kbd> takes the wall length, <kbd>Tab</kbd> cycles the railing type (glass / posts / horizontal / none)."],
];

/** Çizim ve biçimlendirme: [tuş, tr, en] */
const CIZIM = [
  ["L", "<b>Çizgi</b> — Kapanan çizgi yüz olur; bir yüzün iki kenarı arasına çizilen çizgi yüzü böler.",
   "<b>Line</b> (\"Çizgi\") — A closed loop becomes a face; a line drawn between two edges of a face splits that face."],
  ["R", "<b>Dikdörtgen</b> — Yüze çizilirse yüze gömülür, sonra it/çek ile oyuk olur. Altın oran ve kare ipucu.",
   "<b>Rectangle</b> (\"Dikdörtgen\") — Drawn on a face it is imprinted into it, so push/pull turns it into a recess. Golden-ratio and square hints appear while drawing."],
  ["C", "<b>Daire / Çokgen</b> — Kenar sayısı <code>48s</code> gibi yazılarak verilir.",
   "<b>Circle / Polygon</b> (\"Daire\", \"Çokgen\") — Segment count is typed, e.g. <code>48s</code>."],
  ["A", "<b>Yay</b> — İki nokta ve şişkinlik; yarım daireye yakalanır.",
   "<b>Arc</b> (\"Yay\") — Two points plus a bulge; it snaps to a half circle."],
  ["P", "<b>İt / Çek</b> — Yüzü çeker, içeri iterken oyuk açar; başka geometriye hizalanır. <kbd>Ctrl</kbd> ile yeni duvar.",
   "<b>Push / Pull</b> (\"İt / Çek\") — Pulls a face out or pushes it in to hollow it; it aligns to nearby geometry. <kbd>Ctrl</kbd> leaves a new wall behind."],
  ["I", "<b>İçe Ötele</b> — Kenarlardan eşit pay: çerçeve, kasa.",
   "<b>Offset</b> (\"İçe Ötele\") — Equal inset from every edge: frames and casings."],
  ["V", "<b>Tornala</b> — Profil yüzüne tıkla, ekseni iki noktayla ya da ok tuşu + tek tıkla ver: vazo, kolon, kubbe, kemer. <code>270</code> açı, <code>48s</code> parça; iş bittikten sonra yazılan değer sonucu düzeltir.",
   "<b>Revolve</b> (\"Tornala\") — Click the profile face, then set the axis with two points or an arrow key plus one click: vases, columns, domes, arches. <code>270</code> sets the angle, <code>48s</code> the segments; a value typed afterwards corrects the finished result."],
  ["Ctrl+R", "<b>Halka Kes</b> — Kenara dik halka; teker ya da <kbd>+</kbd>/<kbd>−</kbd> ile kesik sayısı.",
   "<b>Loop cut</b> (\"Halka Kes\") — A loop perpendicular to the edge; the wheel or <kbd>+</kbd>/<kbd>−</kbd> sets how many."],
  ["—", "<b>İzle</b> — Profili yüz çevresi ya da kenar zinciri boyunca süpürür, canlı önizlemeli.",
   "<b>Follow Me</b> (\"İzle\") — Sweeps a profile along the perimeter of a face or a chain of edges, with live preview."],
  ["M / Q / S", "<b>Taşı / Döndür / Ölçekle</b> — <kbd>Ctrl</kbd> ile kopya; <code>5x</code> dizi, <code>/4</code> araya böl; döndürmede 15° yapışma ve kopyada <code>6x</code> dairesel dizi; ölçeklemede eksen başına <code>1;2;1</code>.",
   "<b>Move / Rotate / Scale</b> (\"Taşı\", \"Döndür\", \"Ölçekle\") — <kbd>Ctrl</kbd> copies; <code>5x</code> makes an array, <code>/4</code> divides the gap; rotation snaps to 15° and a copy with <code>6x</code> builds a radial array; scaling accepts per-axis <code>1;2;1</code>."],
  ["E", "<b>Silgi</b> — Kenarın üstünden geçince siler ve düz yüzleri birleştirir; <kbd>Shift</kbd>+tık yüz siler.",
   "<b>Eraser</b> (\"Silgi\") — Dragging over an edge deletes it and merges coplanar faces; <kbd>Shift</kbd>+click deletes a face."],
  ["K / T", "<b>Boya / Ölç</b> — 14 renk paleti, özel renk, <kbd>Alt</kbd>+tık damlalık; X/Y/Z bileşenli ölçü ekranda kalır ve panoya kopyalanır, yüze çift tık alanı verir.",
   "<b>Paint / Measure</b> (\"Boya\", \"Ölç\") — A 14-colour palette, custom colours and <kbd>Alt</kbd>+click eyedropper; measurements keep their X/Y/Z components on screen and are copied to the clipboard, and a double click on a face reports its area."],
];

/** Hamur fırçaları: [tuş, tr, en] */
const FIRCA = [
  ["G", "Tut-Çek — hamuru tutar ve çeker", "Grab — takes hold of the surface and pulls it"],
  ["D", "Çiz — kabartarak çizer (<kbd>Ctrl</kbd> oyar)", "Draw — builds the surface up (<kbd>Ctrl</kbd> carves in)"],
  ["U", "Şişir — balon gibi şişirir (<kbd>Ctrl</kbd> söndürür)", "Inflate — swells like a balloon (<kbd>Ctrl</kbd> deflates)"],
  ["H", "Yumuşat — pürüz alır", "Smooth — removes roughness"],
  ["F", "Düzle — ortalama düzleme yatırır", "Flatten — lays the area onto its average plane"],
  ["N", "Sıkıştır — keskin sırt oluşturur", "Pinch — forms a sharp ridge"],
  ["X", "Kırış — ince oluk açar (<kbd>Ctrl</kbd> sırt)", "Crease — cuts a fine groove (<kbd>Ctrl</kbd> raises a ridge)"],
  ["E", "Çıkar — seçili yüzleri normal yönünde çıkarır", "Extrude — extrudes the selected faces along their normal"],
  ["Y", "Maske — boyanan yeri kilitler (<kbd>Alt+Y</kbd> temizler)", "Mask — locks the painted area (<kbd>Alt+Y</kbd> clears it)"],
  ["P", "Köşe boyası — yüzeye renk sürer", "Vertex paint — paints colour onto the surface"],
  ["J", "Bıçak — kenardan kenara tıklayarak yüzü böler", "Knife — splits a face by clicking edge to edge"],
];

/** Kısayol cetveli: [tuş, tr, en] */
const KISAYOL = [
  ["Tab", "Mimari ↔ Hamur modu", "Switch between Architecture and Sculpt mode"],
  ["Ctrl+K", "Komut arama (palet)", "Command search (palette)"],
  ["F1", "Yardım merkezi", "Help centre"],
  ["Boşluk", "Seçim aracı", "Select tool"],
  ["1 / 2 / 3 / 4", "Köşe / kenar / yüz / nesne seçimi", "Vertex / edge / face / object selection"],
  ["Ctrl+Boşluk", "Etkin pencereyi büyüt", "Maximise the active viewport"],
  ["Alt+1…6", "Görünüm modu (gölgeli → tel kafes)", "Display mode (shaded → wireframe)"],
  ["Num 7 / 1 / 3", "Üst / Ön / Sağ görünüş", "Top / Front / Right view"],
  ["Num 5", "Perspektif ↔ ortografik", "Perspective ↔ orthographic"],
  ["Home", "Her şeyi sığdır", "Zoom to fit everything"],
  ["Shift+Z", "Seçime odaklan", "Zoom to selection"],
  ["Z", "Görüş açısı", "Field of view"],
  ["Ctrl+Shift+1…4 / Ctrl+1…4", "Kamera yer imi kaydet / dön", "Save / recall a camera bookmark"],
  ["Alt+Z / Alt+Shift+Z", "Görünüm geçmişinde geri / ileri", "Step back / forward through view history"],
  ["/", "Yalnız seçiliyi göster", "Isolate the selection"],
  ["Ctrl+G / Ctrl+Shift+G", "Grupla / gruptan çıkar", "Group / ungroup"],
  ["Ctrl+Z / Ctrl+Y", "Geri al / yinele (80 adım)", "Undo / redo (80 steps)"],
  ["Ctrl+C / X / V", "Kopyala / kes / yapıştır (imlece yapışır)", "Copy / cut / paste (the object follows the cursor)"],
  ["Ctrl+Shift+V", "Yerinde yapıştır", "Paste in place"],
  ["Ctrl+D / Del", "Çoğalt / sil", "Duplicate / delete"],
  ["Ctrl+A / Ctrl+J", "Hepsini seç / birleştir", "Select all / join"],
  ["Ctrl+H / Ctrl+Shift+H", "Gizle / hepsini göster", "Hide / show all"],
  ["Ctrl+B / Ctrl+Shift+B", "Pürüzsüz böl / kenar pahı", "Smooth subdivide / bevel edge"],
  ["Ctrl+M", "Değiştiriciler", "Modifiers"],
  ["Ctrl+Shift+A", "Dizi penceresi", "Array window"],
  ["Shift+B", "Katı işlemleri (boolean)", "Boolean operations"],
  ["Shift+T", "Tefriş kütüphanesi", "Furniture library"],
  ["Shift+L", "Floor Studio (döşeme desenleri)", "Floor Studio (floor patterns)"],
  ["Shift+C", "Kumaş simülasyonu", "Cloth simulation"],
  ["Shift+R", "Render penceresi", "Render window"],
  ["Alt+P / Alt+K", "Animasyonu oynat / anahtar kare", "Play animation / set keyframe"],
  ["Alt+G", "Kılavuzları göster / gizle", "Show / hide guides"],
  ["[ / ]", "Fırça yarıçapı", "Brush radius"],
  ["O", "Yumuşak taşıma", "Soft move"],
  ["Ctrl+E", "Dışa aktar penceresi", "Export window"],
];

const OLCU = [
  "<code>1200</code>", "<code>1,2m</code>", "<code>45cm</code>", "<code>12\"</code>",
  "<code>5'6\"</code>", "<code>2m 30cm</code>", "<code>2400/3+50</code>",
  "<code>(2400-100)/2</code>", "<code>3000;4000</code>", "<code>4m x 3m</code>", "<code>48s</code>",
];

/* ---------------------------------------------------------------- */
/* Türkçe kılavuz                                                    */
/* ---------------------------------------------------------------- */

const TR = `
<div class="kapak">
  <div class="urun">Kullanım Kılavuzu</div>
  <h1>Edge Master</h1>
  <div class="alt">Mimari modelleme ve serbest biçim — tek programda</div>
  <div class="kutu">
    Sürüm ${SURUM} · 18 Aralık 2026<br>
    Geliştiren: Ufuk Şen · ufuksen.com<br>
    Arayüz dili: Türkçe · Ölçü birimi: mm (değiştirilebilir)
  </div>
</div>

<h2>1. Başlarken</h2>
<p>Edge Master iki çalışma kipini aynı pencerede birleştirir: <b>Mimari</b> kipinde plan çizer gibi duvar, kapı, pencere, kolon, döşeme ve çatı kurarsınız; <b>Hamur</b> kipinde aynı modelin köşe, kenar ve yüzlerini heykel fırçalarıyla biçimlendirirsiniz. Aralarında <kbd>Tab</kbd> ile geçilir; vurgu rengi de değişir (Mimari turkuaz, Hamur mercan), böylece hangi kipte olduğunuzu ekrana bakmadan bilirsiniz.</p>
<p>Program açıldığında karşılama ekranı üç yol sunar: <b>Mimari çizim</b>, <b>Hamurla başla</b> ve <b>Kaldığın yerden</b> (otomatik yedekten devam).</p>

<h3>Ekran düzeni</h3>
<ul>
  <li><b>Üst çubuk:</b> Dosya / Düzen / Görünüm / Ekle / Model / Yardım menüleri, mod anahtarı, komut arama (<kbd>Ctrl+K</kbd>), 1 / 2 / 4 pencere düğmeleri, geri al, yinele, kaydet.</li>
  <li><b>Sol araç çubuğu:</b> moda göre gruplanmış, adlı ve kısayollu araçlar. Grup başlığına tıklayınca katlanır; "Araç adlarını göster" ile geniş (adlı) ya da dar (yalnız simge) görünüm seçilir, tercih hatırlanır.</li>
  <li><b>Sağ panel:</b> üstte her zaman açık <b>Hiyerarşi</b>, altında <b>Özellikler</b>, <b>Geçmiş</b> ve <b>Görünüm</b> sekmeleri.</li>
  <li><b>Durum çubuğu:</b> aracın adım adım ipucu, yapışma anahtarı, birim seçici ve ölçü kutusu.</li>
  <li><b>Üst raf:</b> küp, silindir, küre, koni, simit ve düzlem çizim alanının üstünde durur; tıklayınca ortaya eklenir, sürükleyince istediğiniz yere bırakılır.</li>
</ul>

<div class="not"><b>Yardım merkezi (<kbd>F1</kbd>):</b> ne yapmak istediğinizi yazın; araç ve komutlar listelenir. "Oraya git" menüyü açıp ilgili satırı yanıp sönerek gösterir, gerekirse modu değiştirir; "Çalıştır" işi doğrudan yapar.</div>

<h2 class="bolum">2. Gezinme ve görünümler</h2>
<ul>
  <li>Orta ya da sağ tuş döndürür, <kbd>Shift</kbd> ile kaydırır, teker imlece doğru yakınlaştırır. Adlı ortografik görünüşlerde sağ tuş kaydırır, böylece plan bozulmaz. <kbd>Alt</kbd> + sol tuş da döndürür.</li>
  <li><b>Pencere düzeni:</b> tek, iki (yan yana / üst üste) ve dört pencere (Üst, Ön, Sağ, Perspektif). Her pencerenin kendi görünüşü ve görünüm modu vardır: gölgeli, gölgeli + tel, beyaz maket, hamur ışığı, röntgen, tel kafes.</li>
  <li><b>Kareli defter ızgara:</b> defter / çizgi / nokta biçimi, kare boyu 1 mm – 1 m, kalın çizgi aralığı ve belirginlik ayarlanır. Her pencere kendi düzleminde çizer (Üst → XY, Ön → XZ, Sağ → YZ); uzaklaştıkça incelir, titremez.</li>
  <li><b>Eksen küpü:</b> tıklanan eksenden bakar. Kırmızı X, yeşil Y, mavi Z.</li>
  <li><b>Görüş açısı (<kbd>Z</kbd>):</b> değer yazarak (10, 25, 30°) ya da sürükleyerek. Dar odalarda geniş bakış verir; render aynı açıyla çizer.</li>
  <li><b>Kamera yer imleri:</b> <kbd>Ctrl+Shift+1…4</kbd> kaydeder, <kbd>Ctrl+1…4</kbd> döner; dosyayla birlikte saklanır.</li>
</ul>

<h2 class="bolum">3. Ölçü kutusu</h2>
<p>Ölçü hiçbir yere tıklamadan, doğrudan yazılarak girilir. Kabul edilen biçimler:</p>
<p>${OLCU.join(" · ")}</p>
<ul>
  <li><b>Bitmiş işlemi düzeltme:</b> it/çek bittikten sonra yeni bir ölçü yazarsanız son işlem o değerle yeniden yapılır.</li>
  <li><b>Dizi kopya:</b> kopyadan sonra <code>5x</code> beş kopya, <code>/4</code> araya dört eşit bölüm koyar.</li>
  <li><b>Panelden boyutlandırma:</b> nesnenin X/Y/Z kutusuna ölçü yazınca tam o ölçüye gelir (<kbd>Shift+Enter</kbd> oranlı).</li>
  <li><b>Köşe konumu:</b> tek köşe seçiliyken X/Y/Z koordinatı yazılabilir.</li>
  <li><b>Üzerine gelince ölçü:</b> kenar uzunluğu, yüz alanı ve nesne boyutları fare üstüne gelince görünür.</li>
  <li>Birimler mm, cm, m, inç ve feet; ondalık ayırıcı virgül. Çift tık son it/çek mesafesini tekrarlar.</li>
</ul>

<h2 class="bolum">4. Mimari mod: akıllı nesneler</h2>
<p>Duvar, kolon, döşeme ve çatı parametreli nesnelerdir: ölçü değiştiğinde çekirdek bunları yeniden kurar, komşu duvarlar gönyeyle birleşir, döşeme ve çatı duvarları izler. Elle bir köşe ya da yüz oynatılırsa nesne düz modele döner.</p>
${tablo(["Tuş", "Araç ve kullanımı"], AKILLI.map(([t, tr]) => [`<kbd>${t}</kbd>`, tr]))}
<div class="not"><b>Sığmayan doğrama:</b> duvarda yer yoksa önizlemede "⚠ en çok X sığıyor" yazar. Tıkladığınızda açıklık en yakın boş yere kayar ve sığan genişliğe iner; bildirim istenen ve konan ölçüyü birlikte söyler. <kbd>Ctrl+Z</kbd> geri alır.</div>
<p><b>Merdiven:</b> üst kat döşemesine değen merdiven, döşemede kendi boşluğunu açar (döşeme o andan sonra düz model olur).</p>

<h3>Çizim ve biçimlendirme</h3>
${tablo(["Tuş", "Araç ve kullanımı"], CIZIM.map(([t, tr]) => [`<kbd>${t}</kbd>`, tr]))}
<p><b>Çizim çıkarımları:</b> kenara paralel ve dik hizalar, noktadan hiza (noktalı çizgi), <kbd>Shift</kbd> ile yön kilidi ve orto çizim. <b>Kılavuz çizgileri:</b> Ölç aracında <kbd>Ctrl</kbd>+tık ile kenara paralel kılavuz (uzaklık yazılır) ya da iki noktadan geçen kılavuz; bütün araçlar kılavuza, kesişimine ve noktasına yakalanır (<kbd>Alt+G</kbd> göster/gizle).</p>

<h2 class="bolum">5. Plandan model</h2>
<p>Elinizdeki kat planından modele geçiş altı adımda tamamlanır.</p>
<ol>
  <li><b>Plan içe aktar:</b> PDF, JPG / PNG ya da DXF. PDF'te vektör çizgiler yakalanır, sayfa resmi soluk arka plan olur, yazılar okunur ve saklanır; 1/50 varsayılır. İçe alınınca görünüm üstten sığar ve "Ölçek ver" kendiliğinden başlar.</li>
  <li><b>Altlığa ölçek ver:</b> bilinen bir ölçünün iki ucuna tıklayın, gerçek uzunluğu yazın (<code>556cm</code>, <code>5,56m</code>). Görünür bütün altlıklar birlikte ölçeklenir.</li>
  <li><b>Planı ayır:</b> aynı sayfadaki planlardan birini iki köşeyle kutulayın; çizgisi, yazısı ve resmiyle ayrı altlık olur.</li>
  <li><b>Altlığı taşı:</b> taban noktasından hedefe. Çizim katı seçiliyse altlık o katın kotuna iner — kat planlarını üst üste koymak için.</li>
  <li><b>Yazıdan doğrama:</b> plandaki <code>P 140/180</code> (pencere), <code>K 90/210</code> (kapı), <code>SK 200/250</code> (cam sürme), <code>PK 90/220</code> (balkon kapısı) yazısına tıklayın; en yakın duvara konur. Ölçüler cm; parapet, pencere üst kotundan (varsayılan 220 cm) yükseklik çıkarılarak bulunur. <code>K1 25/50</code> gibi kiriş yazıları elenir. "Plandaki bütün doğramalar" hepsini tek adımda koyar ve özet verir.</li>
  <li><b>Katı üste kopyala:</b> çizim katının duvar, kolon, döşeme, merdiven ve doğramalarını bir üst kata kopyalar; kat yoksa açar, merdiven boşluğunu açar ve çizim katını yukarı alır.</li>
</ol>
<p>Altlık işlemlerinin kendi geri alması vardır (panelde ↶). Altlıklar sahne dosyasına resmi ve yazılarıyla birlikte kaydedilir.</p>

<h2 class="bolum">6. Döşeme, çatı, metraj</h2>
<ul>
  <li><b>Döşeme ve üst döşeme:</b> bina başına plaka, aç/kapa.</li>
  <li><b>19 çatı modeli:</b> kırma, vadili kırma, beşik, kutu beşik, tek eğim, kelebek, mansart, gambrel, tuzluk, yarım kırma, piramit, altıgen, çapraz kırma, kesişen kırma, birleşik, sundurma, Hollanda beşiği, teras, özel. Saçak 40/50/60 cm ve eğim binanın açıklığına göre kendiliğinden gelir, mahya en çok 4,5 m. Ayrıca "seçili yüzden çatı" ve "köşelere kolon".</li>
  <li><b>Metraj:</b> duvar brüt / net / hacim (kalınlığa göre ayrı), kapı-pencere çizelgesi, odalar, döşeme, çatı plan ve yüzey alanı, kolon. CSV kaydedilir ya da panoya kopyalanır.</li>
  <li><b>Oda etiketleri:</b> kapalı odalar alanlarıyla etiketlenir.</li>
  <li><b>Sağ panel:</b> duvarda uzunluk, kalınlık, baş/son yüksekliği (eğimli duvar), hizalama, kavis, taban kotu ve "tüm duvarlara uygula"; her açıklıkta ölçü, parapet, konum, stil, menteşe yönü, kasa rengi; kolonda kesit; döşemede kalınlık, kot, taşma; çatıda tip, eğim, kırılma, saçak, örtü kalınlığı, mahya doğrultusu.</li>
</ul>

<h2 class="bolum">7. İç mimari modülleri</h2>
<ul>
  <li><b>Tefriş kütüphanesi (<kbd>Shift+T</kbd>):</b> 25 türde 150 mobilya. Tıklayın ya da sürükleyin; duvara yaklaşınca sırtını yaslar, <kbd>R</kbd> döndürür. Duvar ve kolonla arasında her zaman 3 cm boşluk kalır, tefrişler birbirine girmez, yer yoksa bırakılmaz.</li>
  <li><b>Floor Studio (<kbd>Shift+L</kbd>):</b> seçili döşemeyi 13 desenle gerçek parçalara böler (parke, karo, balıksırtı…). Derz, kalınlık, açı, varyasyon, malzeme; duvar ve kolon altlarını keser; metraj ve kutu sayısı verir.</li>
  <li><b>Ramp Studio:</b> 50 hazır rampa — engelli erişimi (L / U / Z dönüşlü, sahanlıklı), otopark (düz, kavisli, spiral, helis), mimari. Ölçü ve eğim eşzamanlı; korkuluk, yan duvar, bordür, kaymaz şerit, derz.</li>
  <li><b>SurfaceFun:</b> arazide tıklanarak çizilen alanı düzleştirme (çevresi şevli), eğimli düzlem, it/çek, yumuşatma, kaplama ve delik; sıklaştırma, denetle / onar.</li>
  <li><b>Garden Wall:</b> 13 duvar karakteri, eğimde basamaklı bahçe duvarı; babalar, harpuşta, üst profil; iki tıkla kapı aralığı ve 6 hazır bahçe kapısı.</li>
  <li><b>Cam balkon:</b> seçili korkuluk / parapet duvarlarının üstüne katlanır cam doğrama; köşelerde doğramalar üst üste binmez.</li>
  <li><b>Kumaş simülasyonu (<kbd>Shift+C</kbd>):</b> masa örtüsü, battaniye, branda, vakum, perde, bayrak. Sahnede canlıdır, nesne taşınınca uyar; "Pişir" ile kalıcı nesne olur.</li>
</ul>

<h2 class="bolum">8. Hamur modu</h2>
<p>Mimari bir kutuyu <b>"Hamura çevir"</b> ile şeklini bozmadan sıklaştırırsınız; o andan sonra yüzey yoğrulabilir.</p>
${tablo(["Tuş", "Fırça"], FIRCA.map(([t, tr]) => [`<kbd>${t}</kbd>`, tr]))}
<ul>
  <li>Fırça yarıçapı ekran pikseli olarak tutulur: <kbd>[</kbd> <kbd>]</kbd> ya da <kbd>Ctrl</kbd>+teker; güç <kbd>Shift</kbd>+teker. Simetri X / Y / Z panelden açılır.</li>
  <li>Fırça ucu (alfa): yumuşak, sert, düz, gürültü, çizgili.</li>
  <li><b>Yumuşak taşıma (<kbd>O</kbd>):</b> köşe taşırken çevresi de hamur gibi gelir (300 / 800 / 2000 mm).</li>
  <li>Pürüzsüz böl (<kbd>Ctrl+B</kbd>, Catmull-Clark), düz böl, yumuşat, X/Y/Z aynala (yarım modeli tamamlar), yeniden örgüle (<kbd>Ctrl+R</kbd>), delikleri doldur, köprü, kenar pahı (<kbd>Ctrl+Shift+B</kbd>).</li>
  <li><b>Değiştiriciler (<kbd>Ctrl+M</kbd>):</b> ayna, böl, yumuşat, dizi, kalınlık, yeniden örgü — canlı ve bozmadan; "Ağa işle" ile kalıcı olur.</li>
</ul>

<h2 class="bolum">9. Katı işlemleri, dizi, hiyerarşi</h2>
<ul>
  <li><b>Boolean (<kbd>Shift+B</kbd>):</b> birleştir, çıkar, kesiştir, kırp, böl. Kesicinin üzerine gelince sonuç sahnede canlı görünür; kapalı katı olmayan nesnenin açık kenarları kırmızı işaretlenir, <kbd>F</kbd> ile onarılır. <b>Canlı bağ</b> (<kbd>Alt</kbd>+tık): kesici taşındıkça sonuç güncellenir, sahneyle kaydedilir.</li>
  <li><b>Dizi (<kbd>Ctrl+Shift+A</kbd>):</b> doğrusal (adet ve X/Y/Z aralığı; "değerler toplam mesafe" seçeneği), dairesel (adet, toplam açı, eksen; merkez olarak başka bir nesne seçilebilir), ızgara (<code>5;2;1</code>). Canlı önizleme, <kbd>Enter</kbd> uygular.</li>
  <li><b>Hiyerarşi:</b> sahne → tür klasörleri (duvarlar, kolonlar, döşemeler, üst döşemeler, çatılar, nesneler) → nesneler; seçili duvarın altında kapı ve pencereleri. Tık seçer, <kbd>Ctrl</kbd>+tık ekler/çıkarır, <kbd>Shift</kbd>+tık aralık seçer; göz ve kilit simgeleri, <kbd>F2</kbd> ad, sağ tık menüsü, arama.</li>
  <li><b>Gruplar (<kbd>Ctrl+G</kbd>):</b> iç içe olabilir ("Zemin kat/Duvarlar"); toplu gizlenir, kilitlenir, dağıtılır (<kbd>Ctrl+Shift+G</kbd>).</li>
  <li><b>Son işlemi ayarla</b> paneli: yumuşat, böl, kaynakla, aynala değerleri sonradan kaydırılarak değişir, tek geçmiş adımı olarak.</li>
  <li><b>Kenarları yumuşat:</b> açının altındaki kırılmaların çizgisi gizlenir; kaynaksız dikiş, T-birleşim ve değen kutu yüzleri düz yüzeyde çizgi bırakmaz. Nesneye özel yumuşatma açısı ayarlanabilir.</li>
</ul>

<h2 class="bolum">10. Render</h2>
<p>Üst çubuktaki turuncu <b>Render</b> düğmesi ya da <kbd>Shift+R</kbd> render penceresini modelin yanında açar (varsayılan "yana yerleştir": model solda, render sağda; "büyüt" ya da yüzer pencere de olabilir).</p>
<ul>
  <li>Model değişince render yarım saniye sonra kendiliğinden yenilenir; yalnız değişen nesneler yeniden hesaplanır.</li>
  <li>Kamera iki yönlü bağlıdır: render penceresinde gezindiğinizde model tarafı da döner.</li>
  <li>Malzemeler adlarıyla gider: duvar sıvası, PVC doğrama, cam, ahşap kapı, metal kol, mermer denizlik, kiremit, saçak altı, beton döşeme ve kolon.</li>
  <li>Işık ruh hâlleri, tek tıkla güzelleştirme, malzeme sihirbazı, sunum çıktısı; ekran kartı belleği yetmezse hafif kip.</li>
  <li>Pakette 10 gökyüzü ortamı (HDRI) hazır gelir. Çıktı PNG ya da JPG.</li>
</ul>

<h2 class="bolum">11. Dosya ve dışa aktarma</h2>
<ul>
  <li><b>.edge sahne dosyası</b> (JSON): ayarlar, kamera yer imleri ve pencere düzeni dahil; çift tıkla açılır.</li>
  <li><b>Dışa aktar (<kbd>Ctrl+E</kbd>):</b> tek pencereden PNG, JPG, GLB, OBJ, STL. Görüntüde 1K / 2K / 4K / 8K, oran, arka plan (görünüm / beyaz / saydam) ve JPG kalitesi seçilir; görünüm hedef çözünürlükte karo karo yeniden çizilir, ekran görüntüsü büyütülmez.</li>
  <li><b>GLB:</b> metre ve Y yukarı; gruplar düğüm hiyerarşisi, renkler ve cam korunur. <b>OBJ:</b> metre, Y yukarı (render programları). <b>STL:</b> mm (3B baskı).</li>
  <li><b>Otomatik yedek:</b> 20 saniyede bir; karşılama ekranında "Kaldığın yerden".</li>
  <li>Kaydedilmemiş iş varken kapatma uyarısı çıkar. Kayıt önce geçici dosyaya yazılır: işlem kesilirse eski dosya bozulmaz.</li>
  <li><b>Animasyon:</b> kamera turu (sahne sayfaları sırayla, <kbd>Alt+P</kbd>), güneşin saatten saate yürümesi, nesne anahtar kareleri (<kbd>Alt+K</kbd>); MP4 / WebM, 24 / 30 / 60 kare/sn.</li>
</ul>

<h2 class="bolum">12. Kısayol cetveli</h2>
${tablo(["Tuş", "İşlev"], KISAYOL.map(([t, tr]) => [`<kbd>${t}</kbd>`, tr]))}

<h2 class="bolum">13. İpuçları ve sık karşılaşılanlar</h2>
<ul>
  <li><b>Ölçüyü fareyle değil klavyeyle verin.</b> "Yaklaşık" çizilen her çizgi sonraki adımda bir hata üretir.</li>
  <li><b>Kapalı katı uyarısına kulak verin.</b> Boolean öncesinde açık kenarlar kırmızı işaretlenir; onarmadan devam etmek sonucu bozar.</li>
  <li><b>Akıllı nesneyi elle oynatmadan önce düşünün.</b> Köşe ya da yüz elle oynatılırsa nesne düz modele döner ve parametrik davranışını kaybeder.</li>
  <li><b>Hamura çevirmeden fırça kullanmayın.</b> Mimari kutunun yüz sayısı azdır; "Hamura çevir" şekli bozmadan sıklaştırır.</li>
  <li><b>Büyük sahnede dar araç çubuğu.</b> "Araç adlarını göster" kapatıldığında çizim alanı genişler, tercih hatırlanır.</li>
  <li><b>Dosyayı sık kaydedin</b> — otomatik yedek 20 saniyede bir çalışsa da, kayıt sırasında eski dosyanın korunduğunu bilmek rahat çalıştırır.</li>
</ul>
`;

/* ---------------------------------------------------------------- */
/* İngilizce kılavuz                                                 */
/* ---------------------------------------------------------------- */

const EN = `
<div class="kapak">
  <div class="urun">User Manual</div>
  <h1>Edge Master</h1>
  <div class="alt">Architectural modelling and free-form sculpting in one program</div>
  <div class="kutu">
    Version ${SURUM} · 18 December 2026<br>
    Developed by Ufuk Şen · ufuksen.com<br>
    Interface language: Turkish · Default unit: mm (changeable)
  </div>
</div>

<div class="not"><b>About this manual.</b> Edge Master's interface is in Turkish. This English manual explains what every tool does, and gives the on-screen Turkish label in quotation marks so you can find it, for example <b>Wall</b> ("Duvar"). Nothing here describes an English interface that does not exist.</div>

<h2>1. Getting started</h2>
<p>Edge Master combines two working modes in one window. In <b>Architecture</b> mode ("Mimari") you build walls, doors, windows, columns, slabs and roofs the way you would draw a plan. In <b>Sculpt</b> mode ("Hamur", literally "dough") you shape the vertices, edges and faces of the same model with sculpting brushes. <kbd>Tab</kbd> switches between them and the accent colour changes with the mode — teal for Architecture, coral for Sculpt — so you always know where you are.</p>
<p>The welcome screen offers three ways in: <b>Architectural drawing</b> ("Mimari çizim"), <b>Start sculpting</b> ("Hamurla başla") and <b>Continue where you left off</b> ("Kaldığın yerden"), which restores the automatic backup.</p>

<h3>Screen layout</h3>
<ul>
  <li><b>Top bar:</b> File, Edit, View, Insert, Model and Help menus, the mode switch, command search (<kbd>Ctrl+K</kbd>), the 1 / 2 / 4 viewport buttons, undo, redo and save.</li>
  <li><b>Left toolbar:</b> tools grouped by mode, each with its name and shortcut. Click a group header to collapse it; "Araç adlarını göster" toggles between the wide (named) and narrow (icon-only) layout, and your choice is remembered.</li>
  <li><b>Right panel:</b> the <b>Hierarchy</b> is always open at the top, with <b>Properties</b>, <b>History</b> and <b>View</b> tabs below.</li>
  <li><b>Status bar:</b> step-by-step guidance for the active tool, the snap switch, the unit selector and the measurement box.</li>
  <li><b>Top shelf:</b> cube, cylinder, sphere, cone, torus and plane sit above the canvas; click to add one at the centre, or drag it where you want it.</li>
</ul>

<div class="not"><b>Help centre (<kbd>F1</kbd>):</b> type what you are trying to do and the matching tools and commands appear. "Oraya git" (go there) opens the menu and flashes the relevant row, switching mode if needed; "Çalıştır" (run) simply does it.</div>

<h2 class="bolum">2. Navigation and viewports</h2>
<ul>
  <li>The middle or right mouse button orbits, <kbd>Shift</kbd> pans, and the wheel zooms towards the cursor. In the named orthographic views the right button pans instead, so the plan is never thrown off axis. <kbd>Alt</kbd> + left button also orbits.</li>
  <li><b>Viewport layouts:</b> one, two (side by side or stacked) or four (Top, Front, Right, Perspective). Each viewport keeps its own view and display mode: shaded, shaded + wireframe, white model, sculpt light, x-ray, wireframe.</li>
  <li><b>Squared-paper grid:</b> choose paper, line or dot style, a square size from 1 mm to 1 m, the heavy-line interval and how strongly it shows. Each viewport draws the grid on its own plane (Top → XY, Front → XZ, Right → YZ); it thins out as you zoom away and never flickers.</li>
  <li><b>View cube:</b> click an axis to look along it. X is red, Y green, Z blue.</li>
  <li><b>Field of view (<kbd>Z</kbd>):</b> type a value (10, 25, 30°) or drag. It gives a wide view in tight rooms, and the render uses the same angle.</li>
  <li><b>Camera bookmarks:</b> <kbd>Ctrl+Shift+1…4</kbd> saves, <kbd>Ctrl+1…4</kbd> returns; they are stored in the file.</li>
</ul>

<h2 class="bolum">3. The measurement box</h2>
<p>Dimensions are typed directly — there is no field to click into first. Accepted formats:</p>
<p>${OLCU.join(" · ")}</p>
<ul>
  <li><b>Correcting a finished operation:</b> type a new value after a push/pull and the last operation is redone with it.</li>
  <li><b>Array copy:</b> after a copy, <code>5x</code> makes five copies and <code>/4</code> divides the gap into four equal steps.</li>
  <li><b>Resizing from the panel:</b> type a value into an object's X/Y/Z box and it becomes exactly that size (<kbd>Shift+Enter</kbd> keeps the proportions).</li>
  <li><b>Vertex position:</b> with a single vertex selected you can type its X/Y/Z coordinates.</li>
  <li><b>Hover readout:</b> edge length, face area and object dimensions appear as the cursor passes over them.</li>
  <li>Units are mm, cm, m, inches and feet; the decimal separator is a comma. A double click repeats the last push/pull distance.</li>
</ul>

<h2 class="bolum">4. Architecture mode: smart objects</h2>
<p>Walls, columns, slabs and roofs are parametric objects: when a dimension changes, the core rebuilds them, neighbouring walls mitre into each other, and slabs and roofs follow the walls. If you move a vertex or face by hand, the object reverts to a plain mesh.</p>
${tablo(["Key", "Tool and usage"], AKILLI.map(([t, , en]) => [`<kbd>${t}</kbd>`, en]))}
<div class="not"><b>When an opening does not fit:</b> if the wall has no room, the preview warns "⚠ en çok X sığıyor" (at most X fits). On click the opening slides to the nearest free spot and shrinks to the width that fits; the notification reports both the requested and the placed size. <kbd>Ctrl+Z</kbd> undoes it.</div>
<p><b>Stairs:</b> a stair that meets the slab above cuts its own opening in it (from that point the slab becomes a plain mesh).</p>

<h3>Drawing and shaping</h3>
${tablo(["Key", "Tool and usage"], CIZIM.map(([t, , en]) => [`<kbd>${t}</kbd>`, en]))}
<p><b>Inferences:</b> parallel and perpendicular to an edge, alignment from a point (dotted line), and <kbd>Shift</kbd> to lock a direction for ortho drawing. <b>Guides:</b> <kbd>Ctrl</kbd>+click with the Measure tool creates a guide parallel to an edge (type the distance) or through two points; every tool snaps to guides, their intersections and their points (<kbd>Alt+G</kbd> shows or hides them).</p>

<h2 class="bolum">5. From plan to model</h2>
<p>Going from a floor plan to a model takes six steps.</p>
<ol>
  <li><b>Import the plan:</b> PDF, JPG / PNG or DXF. In a PDF the vector lines are captured, the page image becomes a faint backdrop and the text is read and kept; a scale of 1:50 is assumed. After importing, the view fits from above and the "give scale" tool starts by itself.</li>
  <li><b>Give the underlay a scale:</b> click both ends of a known dimension and type the real length (<code>556cm</code>, <code>5,56m</code>). Every visible underlay is scaled together.</li>
  <li><b>Split the plan:</b> box one of several plans on the same sheet with two corners; it becomes a separate underlay with its lines, text and image.</li>
  <li><b>Move the underlay:</b> from a base point to a target. If a drawing storey is active, the underlay drops to that storey's level — useful for stacking plans.</li>
  <li><b>Openings from labels:</b> click a label such as <code>P 140/180</code> (window), <code>K 90/210</code> (door), <code>SK 200/250</code> (sliding glass) or <code>PK 90/220</code> (balcony door) and the opening is placed in the nearest wall. Sizes are in centimetres; the sill height is the window head height (220 cm by default) minus the height. Beam labels such as <code>K1 25/50</code> are ignored. "Plandaki bütün doğramalar" places every label in one step and reports a summary.</li>
  <li><b>Copy the storey upwards:</b> walls, columns, slabs, stairs and openings of the drawing storey are copied one level up; the storey is created if it does not exist, the stair opening is cut, and the drawing storey moves up.</li>
</ol>
<p>Underlay operations have their own undo (↶ in the panel). Underlays are saved into the scene file together with their image and text.</p>

<h2 class="bolum">6. Slabs, roofs, quantities</h2>
<ul>
  <li><b>Slab and upper slab:</b> one plate per building, switched on or off.</li>
  <li><b>19 roof models:</b> hip, hip with valley, gable, box gable, mono-pitch, butterfly, mansard, gambrel, saltbox, half-hip, pyramid, hexagonal, cross hip, intersecting hip, combined, lean-to, Dutch gable, flat roof and custom. Eaves of 40/50/60 cm and the pitch follow the building's span automatically; the ridge is at most 4.5 m. "Roof from selected face" and "columns at corners" are one command each.</li>
  <li><b>Quantities:</b> wall gross / net / volume (separated by thickness), a door and window schedule, rooms, slabs, roof plan and surface area, columns. Save as CSV or copy to the clipboard.</li>
  <li><b>Room labels:</b> closed rooms are labelled with their area.</li>
  <li><b>Right panel:</b> for a wall — length, thickness, start and end height (sloped wall), alignment, curvature, base level and "apply to all walls"; for each opening — size, sill, position, style, hinge side and frame colour; for columns the section; for slabs thickness, level and overhang; for roofs type, pitch, break, eaves, covering thickness and ridge direction.</li>
</ul>

<h2 class="bolum">7. Interior modules</h2>
<ul>
  <li><b>Furniture library (<kbd>Shift+T</kbd>):</b> 150 pieces across 25 types. Click or drag; a piece puts its back to a nearby wall, and <kbd>R</kbd> rotates it. A 3 cm gap to walls and columns is always kept, pieces never intersect each other, and nothing is dropped where there is no room.</li>
  <li><b>Floor Studio (<kbd>Shift+L</kbd>):</b> splits the selected slab into real pieces using 13 patterns (planks, tiles, herringbone and so on). Joint width, thickness, angle, variation and material are adjustable; it cuts under walls and columns and reports quantities and box counts.</li>
  <li><b>Ramp Studio:</b> 50 ready ramps — accessibility (L, U and Z turns, with landings), car park (straight, curved, spiral, helical) and architectural. Dimensions and slope stay in step; handrails, side walls, kerbs, anti-slip strips and joints included.</li>
  <li><b>SurfaceFun:</b> on a terrain, flatten an area you click out (with graded edges), make a sloped plane, push/pull, smooth, add a surfacing layer or a hole; densify, check and repair.</li>
  <li><b>Garden Wall:</b> 13 wall characters, stepped garden walls on slopes, piers, copings and top profiles; a gate opening in two clicks and 6 ready garden gates.</li>
  <li><b>Glass balcony:</b> folding glass joinery on top of the selected railing or parapet walls; frames never overlap at the corners.</li>
  <li><b>Cloth simulation (<kbd>Shift+C</kbd>):</b> tablecloth, blanket, tarpaulin, vacuum wrap, curtain and flag. It runs live in the scene and follows objects as they move; "Pişir" (bake) turns it into a permanent object.</li>
</ul>

<h2 class="bolum">8. Sculpt mode</h2>
<p>"Hamura çevir" (convert to dough) densifies an architectural box without changing its shape; from then on the surface can be sculpted.</p>
${tablo(["Key", "Brush"], FIRCA.map(([t, , en]) => [`<kbd>${t}</kbd>`, en]))}
<ul>
  <li>Brush radius is kept in screen pixels: <kbd>[</kbd> <kbd>]</kbd> or <kbd>Ctrl</kbd>+wheel; strength is <kbd>Shift</kbd>+wheel. X / Y / Z symmetry is switched on in the panel.</li>
  <li>Brush tips (alphas): soft, hard, flat, noise, striped.</li>
  <li><b>Soft move (<kbd>O</kbd>):</b> moving a vertex brings its surroundings along (300 / 800 / 2000 mm).</li>
  <li>Smooth subdivide (<kbd>Ctrl+B</kbd>, Catmull-Clark), flat subdivide, smooth, mirror on X / Y / Z (completing a half model), remesh (<kbd>Ctrl+R</kbd>), fill holes, bridge two faces, bevel edge (<kbd>Ctrl+Shift+B</kbd>).</li>
  <li><b>Modifiers (<kbd>Ctrl+M</kbd>):</b> mirror, subdivide, smooth, array, solidify, remesh — live and non-destructive; "Ağa işle" (apply to mesh) makes them permanent.</li>
</ul>

<h2 class="bolum">9. Booleans, arrays, hierarchy</h2>
<ul>
  <li><b>Booleans (<kbd>Shift+B</kbd>):</b> union, subtract, intersect, trim, split. Hovering the cutter shows the result live in the scene; open edges of a non-solid object are marked red and <kbd>F</kbd> repairs them. A <b>live link</b> (<kbd>Alt</kbd>+click) keeps the result updated as the cutter moves, and is saved with the scene.</li>
  <li><b>Array (<kbd>Ctrl+Shift+A</kbd>):</b> linear (count and X/Y/Z spacing, with a "values are total distance" option), radial (count, total angle, axis, and another object can act as the centre) and grid (<code>5;2;1</code>). The preview is live; <kbd>Enter</kbd> applies.</li>
  <li><b>Hierarchy:</b> scene → type folders (walls, columns, slabs, upper slabs, roofs, objects) → objects, with a selected wall's doors and windows beneath it. Click selects, <kbd>Ctrl</kbd>+click adds or removes, <kbd>Shift</kbd>+click selects a range; eye and lock icons, <kbd>F2</kbd> to rename, a right-click menu and search.</li>
  <li><b>Groups (<kbd>Ctrl+G</kbd>):</b> they can nest ("Ground floor/Walls"); hide, lock or dissolve them as a whole (<kbd>Ctrl+Shift+G</kbd>).</li>
  <li><b>"Adjust last operation" panel:</b> smooth, subdivide, weld and mirror values can be changed afterwards with a slider, as a single history step.</li>
  <li><b>Soften edges:</b> creases below the chosen angle have their lines hidden, so unwelded seams, T-junctions and touching box faces leave no line on a flat surface. The softening angle can be set per object.</li>
</ul>

<h2 class="bolum">10. Rendering</h2>
<p>The orange <b>Render</b> button in the top bar, or <kbd>Shift+R</kbd>, opens the render window next to the model (by default side by side: model on the left, render on the right; it can also be maximised or floated).</p>
<ul>
  <li>When the model changes, the render refreshes itself half a second later and only the changed objects are recomputed.</li>
  <li>The camera is linked both ways: navigating in the render window also turns the model view.</li>
  <li>Materials carry their names across: wall plaster, PVC joinery, glass, timber door, metal handle, marble sill, roof tile, soffit, concrete slab and column.</li>
  <li>Light moods, one-click enhancement, a material wizard and a presentation output; a light mode kicks in when graphics memory runs short.</li>
  <li>Ten sky environments (HDRI) ship with the package. Output is PNG or JPG.</li>
</ul>

<h2 class="bolum">11. Files and export</h2>
<ul>
  <li><b>.edge scene file</b> (JSON): settings, camera bookmarks and viewport layout included; it opens on a double click.</li>
  <li><b>Export (<kbd>Ctrl+E</kbd>):</b> PNG, JPG, GLB, OBJ and STL from one window. For images choose 1K / 2K / 4K / 8K, the aspect ratio, the background (view, white or transparent) and JPG quality; the view is redrawn tile by tile at the target resolution rather than upscaling a screenshot.</li>
  <li><b>GLB:</b> metres, Y up; groups become a node hierarchy and colours and glass are preserved. <b>OBJ:</b> metres, Y up (for render packages). <b>STL:</b> millimetres (3D printing).</li>
  <li><b>Automatic backup</b> every 20 seconds; "Kaldığın yerden" on the welcome screen resumes it.</li>
  <li>Closing with unsaved work warns you first. A save is written to a temporary file first, so an interrupted save never corrupts the previous file.</li>
  <li><b>Animation:</b> a camera tour through the scene pages (<kbd>Alt+P</kbd>), the sun walking hour by hour, and object keyframes (<kbd>Alt+K</kbd>); recorded to MP4 or WebM at 24 / 30 / 60 fps.</li>
</ul>

<h2 class="bolum">12. Keyboard shortcuts</h2>
${tablo(["Key", "Action"], KISAYOL.map(([t, , en]) => [`<kbd>${t}</kbd>`, en]))}

<h2 class="bolum">13. Tips and common pitfalls</h2>
<ul>
  <li><b>Type dimensions instead of eyeballing them.</b> Every "about right" line produces an error in the next step.</li>
  <li><b>Take the solid warning seriously.</b> Open edges are marked red before a boolean; carrying on without repairing them spoils the result.</li>
  <li><b>Think before editing a smart object by hand.</b> Moving a vertex or face turns it into a plain mesh and it loses its parametric behaviour.</li>
  <li><b>Convert to dough before sculpting.</b> An architectural box has very few faces; "Hamura çevir" densifies it without changing the shape.</li>
  <li><b>Use the narrow toolbar on large scenes.</b> Turning off "Araç adlarını göster" widens the canvas, and the choice is remembered.</li>
  <li><b>Save often</b> — the automatic backup runs every 20 seconds, but knowing the previous file is protected during a save makes for calmer work.</li>
</ul>
`;

/* ---------------------------------------------------------------- */
/* PDF üretimi                                                       */
/* ---------------------------------------------------------------- */

fs.mkdirSync(GECICI, { recursive: true });
fs.mkdirSync(CIKTI, { recursive: true });

const ISLER = [
  { dil: "tr", baslik: `Edge Master ${SURUM} — Kullanım Kılavuzu`, govde: TR },
  { dil: "en", baslik: `Edge Master ${SURUM} — User Manual`, govde: EN },
];

for (const is of ISLER) {
  const html = path.join(GECICI, `kilavuz-${is.dil}.html`);
  const pdf = path.join(CIKTI, `edge-master-kullanim-kilavuzu-${is.dil}.pdf`);
  fs.writeFileSync(html, belge(is.dil, is.baslik, is.govde), "utf8");

  execFileSync(CHROME, [
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${pdf}`,
    `file:///${html.replace(/\\/g, "/")}`,
  ], { stdio: "ignore" });

  const kb = Math.round(fs.statSync(pdf).size / 1024);
  const kelime = is.govde.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  console.log(`${is.dil.toUpperCase()}: ${path.basename(pdf)} — ${kb} KB, ${kelime} kelime, ${(is.govde.match(/<h2/g) ?? []).length} bölüm, ${(is.govde.match(/<tr>/g) ?? []).length} tablo satırı`);
}
