/**
 * Edge Master tanıtım sayfası — TÜRKÇE metinler (20 Aralık 2026).
 * Sayfa düzeni: src/components/EdgeMasterSayfa.astro. İngilizcesi: edge-master-en.ts.
 * Kaynak: claudes/edge-master/docs (OZELLIKLER, CHANGELOG, PROJE). Her sayı oradan.
 */
import { SURUM, SURUM_TARIHI, SSS, FIYAT_TR, FIYAT_TR_SAYI } from "./edge-master-veri.mjs";
export { SSS };

/**
 * Programın can alıcı kısmı (kullanıcı, 20 Ara 2026: "duvarları, kapıları,
 * pencereleri, çatıları ve merdivenleri otomatik oluştur ... en başa").
 * Her satır edge-master/docs/OZELLIKLER.md + CHANGELOG'daki gerçek davranış:
 * duvarı kullanıcı çizer, köşe / T birleşimi otomatik; kapı-pencere sığmazsa
 * kayar ve daralır; plandaki etiketlerden tek adımda doğrama; çatıda saçak ve
 * eğim açıklıktan; merdivende rıht kat yüksekliğinden, 2r+b≈63, döşeme boşluğu.
 */
export const otomatik = {
  ust: "Otomatik mimari",
  baslik: 'Duvarları, kapıları, pencereleri, çatıları ve merdivenleri <span class="t">program kurar</span>.',
  giris: "Siz ölçüyü verin, gerisini Edge Master halletsin. Her parça mimari kurallarla kendiliğinden oluşur: köşeleri tek tek birleştirmek, açıklık kesmek ya da merdiven hesabı yapmak yok.",
  kartlar: [
    { ad: "Duvar", baslik: "Çizin, köşeler kendiliğinden birleşsin", metin: "Duvarları zincir hâlinde çizin, kalınlık ve yüksekliği bir kez yazın. Köşeler gönye, T birleşimleri otomatik; kavisli duvar tek tuşla." },
    { ad: "Kapı", baslik: "Duvara tıklayın, kapı kasasıyla gelsin", metin: "Tek, çift ya da sürgü kanat; kasa, pervaz ve kol hazır. Yer yetmiyorsa program kapıyı en yakın boş yere kaydırır ve sığan genişliğe indirir." },
    { ad: "Pencere", baslik: "Plandaki yazıdan pencere", metin: "Duvara tek tık ya da PDF plandaki P 140/180 yazısına tık. “Plandaki bütün doğramalar” planın bütün kapı ve pencerelerini tek adımda yerine koyar." },
    { ad: "Çatı", baslik: "19 çatı tipi, saçak ve eğim hesaplı", metin: "Kırma, beşik, mansart, kelebek, teras… Tipi seçin; saçağı ve eğimi binanın açıklığına göre program ayarlar." },
    { ad: "Merdiven", baslik: "Kendi hesabını yapan merdiven", metin: "Başlangıca tıklayın, yönü çekin. Rıht sayısı kat yüksekliğinden, basamak rahat merdiven kuralından (2r + b ≈ 63 cm) gelir; üst döşemedeki boşluğu kendisi açar." },
  ],
  alt: "Kat bitti mi? “Katı üste kopyala” duvar, kolon, döşeme, merdiven ve doğramaları bir üst kata taşır, merdiven boşluğunu da açar.",
  btn: "Ücretsiz deneyin",
};

export const sayilar = [
  ["19", "çatı modeli"],
  ["11", "heykel fırçası"],
  ["150", "hazır mobilya"],
  ["50", "hazır rampa"],
  ["13", "zemin deseni"],
  ["80", "adım geri alma"],
];

/**
 * "Mimar için ne kadar kolay?" — kullanıcı: "Mimarların neyi ne kadar kolay
 * yapabileceğinden bahset, ilgi çekici kanca kelimeler ile süsle".
 * Her kancanın arkasındaki iş OZELLIKLER / CHANGELOG 0.22.0'da yazılı; süre
 * ("dakikada") ya da başka programla kıyas YAZILMADI — ölçülmedi.
 * [kanca, ne kadar kolay (rozet), açıklama]
 */
export const kolaylar: [string, string, string][] = [
  ["PDF'i atın, bina çıksın.", "1 komut", "Kat planı PDF'i, resmi ya da DXF'i tek komutla altlık olur; çizgiler ve yazılar okunur, görünüm üstten sığar."],
  ["Ölçeği iki tıkla kurun.", "2 tık", "Plandaki bilinen bir ölçünün iki ucuna tıklayın, gerçek uzunluğu yazın: bütün altlık doğru ölçüye gelir."],
  ["Yazıya tıklayın, pencere otursun.", "1 tık", "Plandaki <code>P 140/180</code> ya da <code>K 90/210</code> yazısına tıklayınca doğrama en yakın duvara kendi ölçüsüyle konur."],
  ["Bütün doğramalar, tek seferde.", "tek adım", "“Plandaki bütün doğramalar” hepsini birden koyar; kaçının konduğunu, daraltıldığını, zaten var olduğunu özetler."],
  ["Bir katı çizin, üstünü kopyalayın.", "1 komut", "Duvar, kolon, döşeme, merdiven ve doğramalar bir üst kata çıkar; merdiven boşluğu kendiliğinden açılır."],
  ["Sığmayan pencereyi program yakalar.", "otomatik", "Duvarda yer yoksa daha koymadan “⚠ en çok X sığıyor” der; tıklayınca en yakın boş yere kayar ve sığan genişliğe iner."],
  ["Çatıyı çizmeyin, seçin.", "19 model", "Kırma, beşik, mansart, kelebek, teras… Saçak ve eğim binanın açıklığına göre kendiliğinden gelir."],
  ["Balkon tek tık.", "1 tık", "Dış duvara dışarıdan tıklayın: döşeme ve üç kenarda korkuluk (cam, dikme ya da yatay) birlikte gelir."],
  ["Metrajı saymayın, kopyalayın.", "CSV", "Duvar brüt / net / hacim, kapı-pencere çizelgesi, odalar, döşeme ve çatı alanları; CSV'ye ya da panoya."],
  ["Ölçüyü yazın, gerisi oluşsun.", "yaz + Enter", "Ölçü kutusuna tıklamadan yazarsınız: <code>3000;4000</code>, <code>2400/3+50</code>, <code>1,2m</code>. Yanlış mı oldu? Yeni ölçüyü yazın, son işlem yeniden yapılır."],
  ["Odayı döşeyin, birbirine girmesin.", "150 mobilya", "Mobilyalar duvara sırtını yaslar, birbirinin içine girmez; zemin 13 desenle gerçek parçalara bölünür, kutu sayısı çıkar."],
  ["Render için dosya göndermeyin.", "Shift+R", "Render penceresi modelin yanında açılır; duvarı kaydırırsınız, render kendiliğinden yenilenir."],
];

/** Son örnekler — programın kendi örnek dosyaları (edge-master/ornekler). */
export const galeri = [
  { ad: "ex-vaziyet-kuzey-yol", w: 860, h: 778, b: "Vaziyet planı — kuzey yolu", a: "20 bloklu konut sitesi: arazi, yol ve bloklar programın içinde kuruldu.", genis: true },
  { ad: "ex-vaziyet-yaya-aksi", w: 860, h: 778, b: "Yaya aksı", a: "Aynı vaziyetin içinden göz hizasında bakış." },
  { ad: "ex-vaziyet-kus-bakisi", w: 860, h: 778, b: "Kuş bakışı", a: "Blokların yerleşimi ve yaya aksı yukarıdan." },
  { ad: "ex-tip-a-on", w: 860, h: 778, b: "Tip A — ön görünüş", a: "Bodrum + zemin + 1 kat; duvar, doğrama ve balkonlar akıllı nesne." },
  { ad: "ex-tip-a-arka", w: 860, h: 778, b: "Tip A — arka görünüş", a: "Aynı blok tipinin bahçe cephesi." },
  { ad: "ex-akiskan-yakin", w: 860, h: 778, b: "Akışkan kaplama — yakın", a: "Hamur modunda biçimlendirilmiş ahşap lamel cephe." },
  { ad: "ex-akiskan-genel", w: 860, h: 778, b: "Akışkan kaplama — genel", a: "Mimari kütle ile serbest biçim aynı sahnede." },
  { ad: "ex-vaziyet-bati-merdiven", w: 860, h: 778, b: "Batı merdiveni", a: "Vaziyetin batı ucundaki merdivenden yaya aksına bakış." },
  { ad: "ex-vaziyet-genel", w: 860, h: 778, b: "Vaziyet — genel bakış", a: "20 bloğun yol boyunca dizilişi." },
];

/* ------------------------------------------------------------------ */
/* Özellikler: önce mimari araçlar, sonra diğer ana araçlar.           */
/* Her öge: [ad, kısayol, açıklama]                                    */
/* ------------------------------------------------------------------ */
export type Arac = [string, string, string];
export type Bolum = {
  id: string;
  ust: string;
  baslik: string;
  giris: string;
  araclar?: Arac[];
  maddeler?: string[];
  adimlar?: string[];
  gorsel?: { ad: string; w: number; h: number; alt: string; not: string; dikey?: boolean };
  renk: "mimari" | "hamur" | "render";
};

export const mimari: Bolum[] = [
  {
    id: "mimari-araclar",
    ust: "Yapı",
    baslik: "Akıllı duvar, kapı, pencere ve kolon",
    giris: "Duvar, kolon, döşeme ve çatı parametreli nesnelerdir: ölçü değişince çekirdek yeniden kurar, köşeler gönyeyle birleşir, döşeme ve çatı duvarları izler. Elle bir köşeyi oynatırsanız nesne düz modele döner — parametrik yapının dışına istediğiniz an çıkarsınız.",
    araclar: [
      ["Duvar", "W", "Zincir çizim; ilk noktaya tıklayınca kapanır. <code>20;270</code> kalınlık;yükseklik. Tab ile hizalama, ↑ kavisli duvar. Köşe ve T birleşimleri kendiliğinden."],
      ["Kapı", "D", "Duvara tıkla, açılış yönünü göster. <code>90;210</code>. Tek, çift, sürgü, cam sürme; kasa, pervaz, kol."],
      ["Pencere", "N", "Duvara tek tık. <code>120;120;90</code> genişlik;yükseklik;parapet. Tek, çift, sürgü, sabit; mermer denizlik."],
      ["Kolon", "Y", "Duvara hizalı kolon (9 tutma noktası, <code>30x50</code>); çok tıkla perde kolon."],
      ["Duvar kes", "X", "İki tık ya da uzunluk yazarak duvarda boşluk açar."],
      ["Düzenle", "J", "Köşeyi sürükle, bağlı duvarlar izlesin; kapı ve pencereyi kaydır ya da kenarından boyutlandır."],
      ["Balkon / teras", "—", "Dış duvara dışarıdan tık: döşeme + üç kenarda korkuluk (cam, dikme, yatay). <code>300;120</code>."],
      ["Sığdırma uyarısı", "—", "Yer yoksa önizlemede “⚠ en çok X sığıyor” yazar; doğrama en yakın boş yere kayar ve sığan genişliğe iner."],
    ],
    gorsel: { ad: "em-mimari-menu", w: 960, h: 600, alt: "Edge Master Mimari menüsü açık", not: "Yatay menüdeki Mimari başlığı: duvar, kapı, pencere, kolon, döşeme, 19 tip çatı, metraj, oda etiketleri, cam balkon, merdiven, korkuluk, kiriş." },
    renk: "mimari",
  },
  {
    id: "plandan-model",
    ust: "Plandan model",
    baslik: "PDF kat planından binaya altı adımda",
    giris: "En çok zaman kazandıran bölüm. Elinizdeki planı altlık yapıp üstünden çizersiniz; plandaki doğrama yazılarını program kendisi okur.",
    adimlar: [
      "<b>Plan içe aktar</b> — PDF, JPG / PNG ya da DXF. PDF'te vektör çizgiler ve yazılar okunur, sayfa resmi soluk arka plan olur.",
      "<b>Altlığa ölçek ver</b> — bilinen bir ölçünün iki ucuna tıkla, gerçek uzunluğu yaz (<code>556cm</code>).",
      "<b>Planı ayır</b> — aynı sayfadaki planlardan birini kutula; ayrı altlık olur.",
      "<b>Altlığı taşı</b> — seçili katın kotuna iner; kat planları üst üste oturur.",
      "<b>Yazıdan doğrama</b> — <code>P 140/180</code>, <code>K 90/210</code>, <code>SK 200/250</code>, <code>PK 90/220</code> yazısına tıkla, en yakın duvara konsun. “Plandaki bütün doğramalar” hepsini tek adımda koyar.",
      "<b>Katı üste kopyala</b> — duvar, kolon, döşeme, merdiven ve doğramalar bir üst kata; merdiven boşluğu kendiliğinden açılır.",
    ],
    gorsel: { ad: "em-arac-cubugu", w: 164, h: 715, alt: "Edge Master dikey mimari araç çubuğu", not: "Dikey araç çubuğu: Seçim, Plandan model, Yapı, Çizim, Dönüştür, Katı.", dikey: true },
    renk: "mimari",
  },
  {
    id: "doseme-cati",
    ust: "Döşeme, çatı ve metraj",
    baslik: "19 çatı modeli ve tek tıkla metraj",
    giris: "Bina başına döşeme ve üst döşeme; çatı saçağı ve eğimi binanın açıklığına göre kendiliğinden gelir.",
    maddeler: [
      "<b>19 çatı modeli:</b> kırma, vadili kırma, beşik, kutu beşik, tek eğim, kelebek, mansart, gambrel, tuzluk, yarım kırma, piramit, altıgen, çapraz kırma, kesişen kırma, birleşik, sundurma, Hollanda beşiği, teras ve özel.",
      "Saçak 40 / 50 / 60 cm; mahya en çok 4,5 m. <b>Seçili yüzden çatı</b> ve <b>köşelere kolon</b> tek komut.",
      "<b>Metraj:</b> duvar brüt / net / hacim, kapı-pencere çizelgesi, odalar, döşeme, çatı plan ve yüzey alanı, kolon — CSV ya da panoya.",
      "<b>Oda etiketleri:</b> kapalı odalar alanlarıyla etiketlenir.",
    ],
    gorsel: { ad: "ex-kat-plani-aksam", w: 1029, h: 1286, alt: "Edge Master ile çizilmiş tefrişli kat planının akşam render'ı", not: "Programın kendi örneği: tefrişli kat planı, akşam ışığı.", dikey: true },
    renk: "mimari",
  },
  {
    id: "ic-mimari",
    ust: "İç mimari modülleri",
    baslik: "Tefriş, zemin, rampa, arazi ve bahçe duvarı içinde",
    giris: "Programın içinde ayrı pencere olarak çalışan hazır kütüphaneler — başka bir eklenti ya da program gerekmez.",
    araclar: [
      ["Tefriş kütüphanesi", "Shift+T", "25 türde 150 mobilya. Duvara yaklaşınca sırtını yaslar, birbirine girmez, duvarla arasında 3 cm kalır."],
      ["Floor Studio", "Shift+L", "Döşemeyi parke, karo, balıksırtı gibi 13 desenle gerçek parçalara böler; metraj ve kutu sayısı çıkar."],
      ["Ramp Studio", "—", "50 hazır rampa: engelli erişimi, otopark (düz, kavisli, spiral, helis) ve mimari rampalar."],
      ["SurfaceFun", "—", "Arazide alan düzleştirme (çevresi şevli), eğimli düzlem, yumuşatma, kaplama ve delik."],
      ["Garden Wall", "—", "13 duvar karakteri, eğimde basamaklı bahçe duvarı, babalar, harpuşta ve 6 hazır bahçe kapısı."],
      ["Cam balkon", "—", "Korkuluk / parapet duvarlarının üstüne katlanır cam doğrama; köşelerde üst üste binmez."],
      ["Kumaş simülasyonu", "Shift+C", "Masa örtüsü, battaniye, perde, bayrak; sahnede canlı, “Pişir” ile kalıcı."],
    ],
    gorsel: { ad: "em-arayuz", w: 960, h: 600, alt: "Edge Master arayüzü, tefrişli kat planı açık", not: "Programın genel arayüzü: üstte yatay menüler ve mod anahtarı, solda dikey araç çubuğu, sağda hiyerarşi ve özellik paneli." },
    renk: "mimari",
  },
];

export const anaAraclar: Bolum[] = [
  {
    id: "cizim",
    ust: "Çizim ve biçimlendirme",
    baslik: "Çizgiden katıya, ölçüyle",
    giris: "Kapanan çizgi yüz olur, yüz it/çek ile katı. Bütün araçlar başka geometriye, kılavuza ve kesişime yakalanır.",
    araclar: [
      ["Çizgi", "L", "Kapanan çizgi yüz olur; yüzün iki kenarı arasına çizilen çizgi yüzü böler."],
      ["Dikdörtgen", "R", "Yüze çizilirse gömülür; altın oran ve kare ipucu."],
      ["Daire / Çokgen", "C", "Kenar sayısı <code>48s</code> gibi yazılır."],
      ["Yay", "A", "İki nokta ve şişkinlik; yarım daireye yakalanır."],
      ["İt / Çek", "P", "Yüzü çeker, içeri iterken oyuk açar; Ctrl ile yeni duvar."],
      ["İçe ötele", "I", "Kenarlardan eşit pay: çerçeve, kasa."],
      ["Tornala", "V", "Profil + eksen: vazo, kolon, kubbe, kemer."],
      ["İzle", "—", "Profili yüz çevresi ya da kenar zinciri boyunca süpürür."],
      ["Taşı / Döndür / Ölçekle", "M / Q / S", "Ctrl ile kopya; <code>5x</code> dizi, <code>/4</code> araya böl."],
      ["Silgi · Boya · Ölç", "E · K · T", "Düz yüzleri birleştirerek siler; 14 renk paleti; X/Y/Z bileşenli ölçü."],
    ],
    renk: "mimari",
  },
  {
    id: "hamur",
    ust: "Hamur modu",
    baslik: "Bir küpü hamur gibi yoğurun",
    giris: "<kbd>Tab</kbd> ile Hamur moduna geçince vurgu rengi mercana döner, sol çubuk heykel fırçalarına dönüşür. Mimari kutuyu “Hamura çevir” ile şeklini bozmadan sıklaştırırsınız.",
    araclar: [
      ["Tut-Çek", "G", "Hamuru tutar ve çeker."],
      ["Çiz", "D", "Kabartarak çizer, Ctrl ile oyar."],
      ["Şişir", "U", "Balon gibi şişirir."],
      ["Yumuşat", "H", "Pürüz alır."],
      ["Düzle", "F", "Ortalama düzleme yatırır."],
      ["Sıkıştır", "N", "Keskin sırt."],
      ["Kırış", "X", "İnce oluk ya da sırt."],
      ["Çıkar", "E", "Seçili yüzleri normal yönünde çıkarır."],
      ["Maske", "Y", "Boyanan yeri kilitler."],
      ["Köşe boyası", "P", "Yüzeye renk sürer."],
      ["Bıçak", "J", "Kenardan kenara tıklayarak yüzü böler."],
    ],
    maddeler: [
      "Simetri X / Y / Z; fırça ucu yumuşak, sert, düz, gürültü ya da çizgili.",
      "Pürüzsüz böl (Catmull-Clark), yeniden örgüle, delikleri doldur, köprü, kenar pahı.",
      "Canlı değiştiriciler: ayna, böl, yumuşat, dizi, kalınlık, yeniden örgü — “Ağa işle” ile kalıcı.",
    ],
    gorsel: { ad: "em-hamur-modu", w: 960, h: 600, alt: "Edge Master hamur modu, heykel fırçaları", not: "Hamur modu: arayüz mercana döner, sol çubukta heykel fırçaları; üstte köşe / kenar / yüz / nesne seçimi." },
    renk: "hamur",
  },
  {
    id: "render",
    ust: "Ücretsiz render motoru",
    baslik: "Render Fun içinde ve ücretsiz",
    giris: "Ücretsiz render motoru <b>Render Fun</b>, Edge Master'a ücretsiz olarak eklendi ve Edge Master'da çok verimli çalışır: modeli tanıdığı için yalnız değişen nesneleri yeniden hesaplar. Üst çubuktaki turuncu <b>Render</b> düğmesi (<kbd>Shift+R</kbd>) pencereyi modelin yanında açar; ayrı program, dışa aktarma ya da dosya taşıma yok.",
    maddeler: [
      "Model değiştiğinde render yarım saniye sonra kendiliğinden yenilenir; yalnız değişen nesneler yeniden hesaplanır.",
      "Kamera iki yönlü bağlı: render penceresinde gezinince model tarafı da döner.",
      "Sekmeler: <b>Işık, Malzeme, Kütüphane, Kamera, Kalite, Renk, Detay, Karıştır</b> ve Ayarlar.",
      "Işık ruh hâlleri (gündüz, bulutlu, gün batımı, gece), tek tıkla güzelleştirme, malzeme sihirbazı, sunum çıktısı.",
      "Kalite kademeli; <b>Akıllı Denetim</b> sahneyi sayar. Ekran kartı belleği yetmezse hafif kip.",
      "Pakette 10 gökyüzü ortamı (HDRI); çıktı PNG ya da JPG.",
    ],
    gorsel: { ad: "em-render-fun", w: 960, h: 600, alt: "Edge Master render penceresi modelin yanında", not: "Solda model, sağda canlı render; sağ kenarda bölüm sekmeleri, altta ışık ruh hâlleri ve kalite kademeleri." },
    renk: "render",
  },
  {
    id: "olcu",
    ust: "Ölçü kutusu",
    baslik: "Yazdığınız şey olur",
    giris: "Ölçü hiçbir yere tıklamadan, doğrudan yazılarak girilir: <code>1200</code> · <code>1,2m</code> · <code>45cm</code> · <code>5'6\"</code> · <code>2m 30cm</code> · <code>2400/3+50</code> · <code>3000;4000</code> · <code>4m x 3m</code> · <code>48s</code>",
    maddeler: [
      "<b>Bitmiş işlemi düzeltme:</b> it/çek bittikten sonra yeni ölçü yazarsanız son işlem o değerle yeniden yapılır.",
      "<b>Dizi kopya:</b> kopyaladıktan sonra <code>5x</code> beş kopya, <code>/4</code> araya dört eşit bölüm.",
      "<b>Panelden boyutlandırma:</b> X/Y/Z kutusuna yazılan ölçüye tam gelir (Shift+Enter oranlı).",
      "Birimler mm, cm, m, inç, feet; kenarın üstünde uzunluk, yüzün üstünde alan görünür.",
    ],
    renk: "mimari",
  },
  {
    id: "gorunum",
    ust: "Görünüm ve kamera",
    baslik: "Dört pencere, altı görünüm modu",
    giris: "Tek, iki ya da dört pencere; dörtlü düzen Üst, Ön, Sağ ve Perspektif. Her pencerenin kendi görünüm modu ve kendi ızgarası var.",
    maddeler: [
      "Görünüm modları: gölgeli, gölgeli + tel, beyaz maket, hamur ışığı, röntgen, tel kafes (<kbd>Alt+1…6</kbd>).",
      "Kareli defter ızgara: defter / çizgi / nokta, kare boyu 1 mm – 1 m; uzaklaştıkça incelir.",
      "Görüş açısı (<kbd>Z</kbd>): dar odalarda geniş bakış, render aynı açıyla çizer.",
      "Kamera yer imleri <kbd>Ctrl+1…4</kbd>; yalnız seçili <kbd>/</kbd>; görünüm geçmişi <kbd>Alt+Z</kbd>.",
    ],
    gorsel: { ad: "em-dort-pencere", w: 960, h: 600, alt: "Edge Master dört pencere düzeni", not: "Dört pencere (Alt+W): Üst, Ön, Sağ ve Perspektif aynı anda." },
    renk: "mimari",
  },
  {
    id: "kati",
    ust: "Katı işlemleri ve düzen",
    baslik: "Boolean, dizi, hiyerarşi ve gruplar",
    giris: "Sahne büyüdükçe düzeni kaybetmemeniz için.",
    maddeler: [
      "<b>Boolean:</b> birleştir, çıkar, kesiştir, kırp, böl — sonuç sahnede canlı; <b>canlı bağ</b> ile kesici taşındıkça güncellenir.",
      "<b>Dizi</b> (<kbd>Ctrl+Shift+A</kbd>): doğrusal, dairesel (masanın çevresine sandalye) ve ızgara.",
      "<b>Hiyerarşi paneli:</b> tür klasörleri, göz ve kilit simgeleri, arama, sağ tık menüsü.",
      "<b>Gruplar</b> (<kbd>Ctrl+G</kbd>) iç içe; kılavuz çizgileri; “son işlemi ayarla” paneli.",
    ],
    gorsel: { ad: "em-model-menu", w: 960, h: 600, alt: "Edge Master Model menüsü", not: "Model menüsü: dizi, tornala, hamura çevir, pürüzsüz böl, aynalama, boya kovası, kumaş simülasyonu." },
    renk: "hamur",
  },
  {
    id: "dosya",
    ust: "Dosya ve güvenlik ağı",
    baslik: "Dışa aktarma, otomatik yedek, 80 adım geri alma",
    giris: "Modeliniz hiçbir zaman programın içinde hapis kalmaz.",
    maddeler: [
      "<b>.edge sahne dosyası:</b> ayarlar, kamera yer imleri ve pencere düzeni dahil.",
      "<b>Dışa aktar</b> (<kbd>Ctrl+E</kbd>): PNG, JPG, GLB, OBJ, STL; görüntü 1K – 8K, karo karo yeniden çizilir.",
      "<b>GLB:</b> metre ve Y yukarı; gruplar, renkler ve cam korunur.",
      "20 saniyede bir otomatik yedek; kayıt önce geçici dosyaya yazılır, eski dosya bozulmaz.",
    ],
    renk: "mimari",
  },
  {
    id: "yardim",
    ust: "Yardım merkezi",
    baslik: "Ne yapmak istediğinizi yazın",
    giris: "<kbd>F1</kbd> yardım merkezi: araç ve komutlar çıkar. “Oraya git” menüyü açıp ilgili satırı yanıp sönerek gösterir, “Çalıştır” işi doğrudan yapar. Ayrıca <kbd>Ctrl+K</kbd> komut paleti ve durum çubuğunda adım adım ipucu.",
    gorsel: { ad: "em-yardim-merkezi", w: 960, h: 600, alt: "Edge Master yardım merkezi", not: "F1 yardım merkezi: konuyu seçin, sağda adım adım anlatım; bağlantı komutun menüdeki yerini gösterir." },
    renk: "mimari",
  },
];


/** Arayüz metinleri (bileşendeki sabit yazılar). */
export const u = {
  dil: "tr" as const,
  yol: "/edge-master",
  karsiYol: "/en/edge-master",
  iletisim: "/iletisim/",
  title: "Edge Master — Mimari ve Serbest Biçim 3B Çizim Programı",
  description:
    "Edge Master: plan çizer gibi kolay mimari modelleme, köşe ve yüz düzeyinde heykel fırçaları, PDF plandan model, içinde render. Türkiye fiyatı 10.000 TL.",
  ana: "Ana sayfa",
  anaUrl: "https://www.ufuksen.com/",
  ustHero: "Mimarlar ve iç mimarlar için 3B çizim programı",
  h1: 'Plan çizer gibi <span class="t">bina kurun</span>, hamur gibi <span class="c">yoğurun</span>.',
  heroGiris:
    "Duvarı çizin; kapıyı, pencereyi, çatıyı ve merdiveni program kursun. Metrajıyla akıllı mimari modelleme; köşe ve yüz düzeyinde heykel fırçaları; PDF plandan model ve modelin yanında canlı render. Hepsi tek pencerede, Türkçe arayüzle.",
  btnOzellik: "Özellikleri keşfet",
  btnFiyat: "Fiyat",
  meta: `v${SURUM} · ${SURUM_TARIHI} · Windows · Rust çekirdek`,
  rozet: `Türkiye fiyatı: Yıllık ${FIYAT_TR} · KDV dahil`,
  fiyatSure: "/ yıl",
  rozet2: "Ücretsiz render motoru dahil",
  heroAlt:
    "Edge Master'da açık üç katlı ev projesi: cam korkuluklu balkonlar, giriş merdiveni, solda mimari araç çubuğu, sağda hiyerarşi paneli",
  heroNot: "Programın en yeni örneği: 48 nesnelik üç katlı ev, Mimari modda.",
  sayilarEtiket: "Rakamlarla Edge Master",
  modUst: "İki mod, tek program",
  modBaslik: "Tab'a basın, programın karakteri değişsin",
  modlar: [
    ["Mimari", "Ölçüyle çalışan akıllı nesneler", "Duvar, kapı, pencere, kolon, döşeme, çatı. Ölçü değişince bina kendini yeniden kurar; komşu duvarlar gönyeyle birleşir."],
    ["Hamur", "Köşe, kenar ve yüz düzeyinde serbest biçim", "11 heykel fırçası, simetri, maske ve canlı değiştiriciler. Mimari kütlenin üstünde akışkan bir cephe aynı sahnede."],
  ],
  kolayUst: "Mimar için ne kadar kolay?",
  kolayBaslik: 'Plandan binaya giden yolda <span class="t">sıkıcı işleri</span> program yapar',
  kolayGiris:
    "Duvarı tek tek ölçmek, pencereyi kat kat yerleştirmek, metrajı elle saymak… Edge Master bu işlerin her birini birkaç tıka indirir. Sağdaki rozet, işin kaç adımda bittiğini söylüyor.",
  ornekUst: "Son örnekler",
  ornekBaslik: "Programın içinde çizildi, programın içinde render alındı",
  ornekGiris: "Aşağıdaki görsellerin hepsi Edge Master'ın kendi örnek dosyalarından: model de render de program içinde.",
  aksam: "Akşam",
  gece: "Gece",
  aksamAlt: "Tefrişli kat planı, akşam render'ı",
  geceAlt: "Tefrişli kat planı, gece render'ı",
  kiyasEtiket: "Akşam ve gece render'ını karşılaştır",
  kiyasNot: "Aynı kat planı, aynı kamera: çizgiyi sürükleyin, solda akşam ışığı, sağda gece.",
  ozUst: "Özellikler",
  ozBaslik: "Önce mimari araçlar, sonra diğer ana araçlar",
  ozNav: "Özellik bölümleri",
  grupA: ["Mimari araçlar", "Bina kurmak için: yapı elemanları, plandan model, çatı ve metraj, iç mimari modülleri."],
  grupB: ["Diğer ana araçlar", "Modelleme, hamur, render, ölçü, görünüm, düzen, dosya ve yardım."],
  tekUst: "Perde arkası",
  tekBaslik: "Saf Rust çekirdek, akıcı fırça",
  teknoloji: [
    ["Rust çekirdek", "Üçgenleme, it/çek, tornalama, boolean, Catmull-Clark, heykel fırçaları — geometri tek yerde."],
    ["WebAssembly", "Çekirdek arayüze doğrudan bağlı; araya IPC girmediği için fırça vuruşu akıcı."],
    ["three.js arayüz", "TypeScript ile yazılmış görünüm, araçlar ve paneller."],
    ["Tauri 2 kabuk", "Yerel masaüstü programı; Rust tarafı orada yalnız dosya işlerini yapar."],
  ],
  fiyatUst: "Fiyat",
  fiyatBaslik: "Tek program, bütün araçlar",
  fiyatAd: "Edge Master · Türkiye",
  fiyat: FIYAT_TR,
  waBtn: "WhatsApp ile satın al",
  waMesaj: "Merhaba, Edge Master satın almak istiyorum.",
  demoBtn: "Ücretsiz deneme sürümünü indir",
  demoNot: "Windows · 42 MB · anahtarsız 20 gün ücretsiz · ilk açılışta internet gerekir",
  fiyatAlt: "KDV dahil · 1 yıllık lisans",
  kdvDahil: true,
  fiyatSayi: FIYAT_TR_SAYI,
  paraBirimi: "TRY",
  bolge: "TR",
  fiyatMaddeler: [
    "Mimari araçlar: duvar, kapı, pencere, kolon, 19 çatı modeli, metraj",
    "PDF / resim / DXF plandan model, yazıdan doğrama",
    "Hamur modu: 11 heykel fırçası ve canlı değiştiriciler",
    "Render Fun render motoru — ücretsiz dahil",
    "Tefriş, Floor Studio, Ramp Studio, SurfaceFun, Garden Wall, kumaş simülasyonu",
    "Türkçe ve İngilizce PDF kullanım kılavuzu",
  ],
  fiyatBtn: "ya da iletişim formundan yazın",
  fiyatNot: `Windows · sürüm ${SURUM}`,
  kilUst: "Kullanım kılavuzu",
  kilBaslik: "Türkçe ve İngilizce kılavuz, ücretsiz indirin",
  kilTr: ["Türkçe Kullanım Kılavuzu", `Sürüm ${SURUM} · A4 PDF · 13 bölüm · kısayol cetveli`, "PDF indir ↓"],
  kilEn: ["English User Manual", `Version ${SURUM} · A4 PDF · 13 chapters · shortcut reference`, "Download PDF ↓"],
  kilNot: 'İngilizce kılavuzda ekrandaki düğme adları programın Türkçe arayüzündeki hâliyle tırnak içinde verilir, örneğin <em>Wall ("Duvar")</em>.',
  sssUst: "Sık sorulan sorular",
  sssBaslik: "Merak edilenler",
  cagriBaslik: "Edge Master'ı yakından görmek ister misiniz?",
  cagriMetin: `Satın almak ya da önce programı canlı görmek için yazın. Türkiye fiyatı KDV dahil ${FIYAT_TR}, 1 yıllık lisans.`,
  cagriBtn: "İletişime geç",
  cagriKil: "Kılavuzu indir",
  acikIsler: "Açık işler: fırça başına dinamik yoğunlaştırma ve kod imzalı kurucu. Bittiğinde bu sayfa güncellenecek.",
  semaAciklama:
    "Mimari modelleme ile köşe ve yüz düzeyinde serbest biçimlendirmeyi tek pencerede birleştiren 3B çizim programı. Rust çekirdek, WebAssembly, three.js ve Tauri 2 ile yazıldı.",
  inLanguage: "tr-TR",
  rfUst: "Ücretsiz render motoru",
  rfBaslik: 'Render Fun, Edge Master\'a <span class="t">ücretsiz</span> eklendi',
  rfMetin:
    "Ücretsiz render motorumuz Render Fun, Edge Master'ın içinde hazır gelir; ayrıca satın alınmaz, ayrıca kurulmaz. Edge Master'da çok verimli çalışır: model değiştiğinde yarım saniye sonra kendiliğinden yenilenir ve yalnız değişen nesneleri yeniden hesaplar. Kamera iki pencerede birlikte döner.",
  rfMaddeler: ["Ücretsiz, Edge Master'a dahil", "Yalnız değişen nesneler yeniden hesaplanır", "Işık ruh hâlleri, malzeme sihirbazı, 10 HDRI"],
  rfBtn: "Render Fun'ı tanıyın",
  rfUrl: "https://renderfun.com/tr/",
  dersUst: "Dersler",
  dersBaslik: "30 derslik ücretsiz eğitim seti",
  dersMetin: "Sıfırdan uzmanlığa: Edge Master'ı adım adım anlatan 30 derslik Türkçe video seti YouTube'da. Kılavuzla birlikte izleyin.",
  dersListeAd: "Edge Master Türkçe Eğitim Seti (30 Ders) — Sıfırdan Uzmanlığa",
  dersBtn: "Oynatma listesini aç",
  dersOynat: "Dersleri burada oynat",
};
