/**
 * Kapı Stüdyosu tanıtım sayfası — TÜRKÇE metinler (30 Aralık 2026).
 * Düzen: src/components/KapiStudyosuSayfa.astro. İngilizcesi: kapi-studyosu-en.ts.
 *
 * Kaynak: E:\Projeler\kapi-studyo-masaustu (README sürüm özeti 0.1–0.9.11, docs/LISANS-DEMO.md,
 * docs/yenilikler-*.md) ve "Kapı Stüdyosu Reklam ve Pazarlama" oturumunun kancaları.
 * Her özellik programda var; süre / hız kıyası yazılmadı (yalnız README'de ölçülen 3B yenilenme).
 * Fiyat kullanıcıdan (30 Ara 2026): "fiyat olarak 25.000Tl olarak fiyatlandır".
 * Lisans 1 yıllık (kullanıcı, 30 Ara 2026: "lisansın 1 yıllık olduğunu altın sarısı ile yaz"). KDV yazılmadı (onaylanmadı).
 * KURAL: sitede programın hangi teknolojiyle yazıldığı yazılmaz.
 */
import { SURUM, FIYAT_TR, FIYAT_TR_SAYI } from "./kapi-studyosu-veri.mjs";

export const u = {
  dil: "tr" as "tr" | "en",
  yol: "/kapi-studyosu",
  karsiYol: "/en/door-studio",
  title: "Kapı Stüdyosu — Kapı Tasarım, Pafta, Kesim Listesi ve CNC Programı",
  description:
    "Kapı Stüdyosu: kasa, pervaz ve kanadı tasarlayın; pafta, kesim listesi, CNC kodu, metraj, maliyet ve müşteri teklifi tek tıkla çıksın. Kapı üreticileri için masaüstü program. 25.000 TL.",
  semaAciklama:
    "Kapı üreticileri için masaüstü tasarım ve üretim programı: kasa, pervaz, kanat tasarımı, A3 pafta, kesim listesi, CNC G-kodu, metraj, maliyet, teklif, broşür ve render.",
  ana: "Ana sayfa",
  anaUrl: "https://www.ufuksen.com/",
  inLanguage: "tr-TR",
  paraBirimi: "TRY",
  fiyatSayi: FIYAT_TR_SAYI,
  fiyat: FIYAT_TR,
  lisans: "1 yıllık lisans",
  surum: SURUM,

  ustHero: "Kapı üreticileri için masaüstü program",
  h1: 'Kapıyı bir kez çizin. <span class="t">Atölyenin bütün kâğıdı</span> kendiliğinden çıksın.',
  heroGiris:
    "Kasa, pervaz ve kanadı ölçüsüyle tasarlayın; pafta, kesim listesi, CNC kodu, metraj, maliyet ve müşteri teklifi aynı tasarımdan çıksın. Müşteriye üretilmemiş kapının fotoğraf gibi görüntüsünü gösterin.",
  zincir: ["Ölçü", "3B kapı", "Pafta", "Kesim listesi", "CNC", "Teklif"],
  btnDemo: "Demo iste",
  btnAl: "Satın al",
  btnFiyat: "Fiyatı gör",
  heroAlt: "Kapı Stüdyosu render penceresi: ceviz kaplama kapı, duvar aplikleri ve saksıda bitki",
  heroNot: "Programın render penceresinden alınmış görüntü.",
  kapiAc: "Kapıyı aç ya da kapat",
  kapiIpucu: "Kapıya tıklayın: açılır, kapanır.",
  yuzenler: [["ks-pafta-genel", "A3 pafta"], ["ks-ekran-isleme", "CNC kodu"], ["ks-pafta-kesim", "Kesim planı"], ["ks-ekran-teklif", "Teklif PDF"]] as [string, string][],
  serit: ["Kasa", "Pervaz", "Kanat", "L kasa", "Seren", "Profil çizimi", "A3 pafta", "DXF", "STEP", "Kesim listesi", "CNC G-kodu", "Barkodlu etiket", "Metraj", "Maliyet", "Teklif PDF", "Broşür", "Render", "RAL", "HOPPE", "Häfele", "Excel şantiye listesi", "Şantiye ölçüsü"],
  rozet: `${FIYAT_TR} · Windows`,

  /* ===== Satış düzeni (31 Ara 2026, kullanıcı: "daha pazarlamaya yönelik ve daha etkili bir sayfa").
     Sıra: kimlik / duygu → gerçek kanıt (programdan görüntü) → kazanç → teklif. Uydurma yorum, sayı, aciliyet yok. ===== */
  sHeroUst: "Kapı üreticileri için tasarım ve üretim programı",
  sH1: 'Müşteriniz kapıyı <span class="t">üretmeden önce</span> görsün. Teklifi masadan kalkmadan alsın.',
  sHeroGiris: "Ölçüyü girin, kaplamayı seçin. Fotoğraf gibi render, teklif PDF'i, A3 pafta, kesim listesi ve CNC kodu aynı tasarımdan çıksın. Kâğıtla değil, kapıyla satın.",
  sBtnDemo: "5 gün ücretsiz deneyin",
  sBtnFiyat: "Fiyatı gör",
  sGuven: ["5 günlük demoda bütün özellikler açık", "Türkçe arayüz", "Windows masaüstü programı"],

  // 1 Oca 2027: kapı başına fiyat, videolar, laminat mini hesabı, kapalı listeler
  sKapiBasi: "Örnek: yılda {n} kapı yapan atölyede kapı başına yaklaşık {x}.",
  sKapiBasiLink: "Kendi sayınızla hesaplayın",
  vsUst: "30 saniyede izleyin",
  vidEtiket: "30 sn · sesli",
  vidOynat: "Videoyu oynat",
  vidDilNot: "",
  videolar: {
    bu: ["Bu kapı yok, daha üretilmedi", "Müşteri karar veremiyorsa kapısını üretmeden gösterin."],
    olcu: ["Ölçü değişti, kapıyı baştan çizme", "900 değil 800 olacak: tek rakam, bütün çıktılar yenilenir."],
    liste: ["60 kapılık liste geldi, tek tek yazma", "Şantiye listesi Excel'den gelir, aynı ölçüler gruplanır."],
    sattin: ["Kapıyı sattın, peki kazandın mı?", "Bir kalemi unutmadan maliyet, kâr ve teklif."],
    bobin: ["Laminatta bobin mi, plaka mı?", "Aynı kapı işi iki sütunda: metre, plaka, lira ve fire."]
  } as Record<"bu" | "olcu" | "liste" | "sattin" | "bobin", [string, string]>,
  lhId: "laminat-hesabi",
  lhUst: "Ücretsiz hesap · kayıt yok",
  lhBaslik: 'Laminatta <span class="t">bobin mi, plaka mı</span> ucuz?',
  lhGiris: "Kapı sayınızı, ölçünüzü ve kendi alış fiyatlarınızı yazın; metre / adet, lira ve fire yan yana çıksın. Telefon ya da kayıt istemez. Hesap, Kapı Stüdyosu'nun laminat karşılaştırmasıyla aynı sonucu verir.",
  lhKapi: "Kapılar",
  lhAdet: "Kapı sayısı",
  lhGen: "Kasa içi genişlik (mm)",
  lhYuk: "Kasa içi yükseklik (mm)",
  lhKasa: "Kasa",
  lhKasaL: "L kasa",
  lhKasaD: "Düz kasa",
  lhBobin: "Bobin",
  lhPlaka: "Plaka",
  lhEn: "En (mm)",
  lhBoyM: "Boy (m)",
  lhBoyMm: "Boy (mm)",
  lhPay: "Kenar payı (mm)",
  lhFiyatM: "Fiyat (TL / metre)",
  lhFiyatP: "Fiyat (TL / plaka)",
  lhOrnek: "Hazır gelen ölçü ve fiyatlar örnektir; kendi değerlerinizi yazın.",
  lhMetre: "metre",
  lhRulo: "bobin",
  lhPlakaAdet: "plaka",
  lhFire: "fire",
  lhUcuz: "Bu değerlerle daha uygun",
  lhFark: "fark",
  lhEsit: "Bu değerlerle iki yol aynı tutuyor.",
  lhSigmadi: "Bu kapı ölçüsü bu ene / boya sığmıyor.",
  lhParca: "Kesilecek parça: {n} adet, {e} × {b} mm (kapı başına iki yüz).",
  lhVarsay: "Hesapta yalnız kanat kaplanır (iki yüz). Kanat 40 mm, kenar bandı yok; kaplama kenara da döner, desen yönü korunur. Kenar payı her kenara eklenir. Bunlar programın hazır ayarlarıdır; programda hepsi değiştirilebilir, kasa ve pervaz da hesaba girer.",
  lhBtn: "Bunu kendi kapılarınızda deneyin",
  ayarAc: "{n} ayar başlığının hepsini göster",
  ayarKapa: "Ayarları gizle",
  ozAc: "Bütün özellikleri göster ({n} bölüm)",
  ozKapa: "Özellikleri gizle",
  kanitUst: "Hepsi programdan, hepsi aynı kapıdan",
  kanitBaslik: 'Bir tasarım. <span class="t">Altı çıktı.</span>',
  kanitGiris: "Aşağıdaki görüntülerin hiçbiri çizim ya da maket değil; hepsi Kapı Stüdyosu'nun kendi ekranından. Büyütmek için tıklayın.",
  kanitlar: [
    ["Render", "ks-render-antrasit"],
    ["3B model", "ks-ekran-patlat"],
    ["A3 pafta", "ks-pafta-genel"],
    ["Kesim planı", "ks-pafta-kesim"],
    ["CNC kodu", "ks-ekran-isleme"],
    ["Teklif PDF", "ks-ekran-teklif"],
  ] as [string, string][],
  kapat: "Kapat",

  osUst: "Bugün atölyede",
  osBaslik: 'Ustalığınız <span class="t">kâğıt işine</span> harcanmasın',
  osOnce: "Bugün",
  osSonra: "Kapı Stüdyosu ile",
  os: [
    ["Her ölçü değişikliğinde pafta baştan çiziliyor.", "Ölçüyü değiştirin; A3 pafta kendiliğinden yenilenir. PDF ya da DXF."],
    ["Kesim listesi Excel'de; bir rakam kaçarsa kasa boşa kesilir.", "Kesim listesi ve stok planı modelden okunur, fire yüzdesiyle."],
    ["CNC kodu ayrı programda, ayrı kişide hazırlanıyor.", "Kanat yüzünün CNC kodu aynı tasarımdan çıkar; kavisler kırık çizgiye bölünmeden, pürüzsüz yay olarak kesilir."],
    ["Teklif günler sonra gidiyor; müşteri o arada başka atölyeye soruyor.", "Teklif PDF'i tasarımla birlikte hazır: iskonto, taksit, teslim süresi. Kârınız görünmez."],
    ["Müşteri kapıyı katalogdan hayal etmeye çalışıyor.", "Kendi kapısını kendi kaplamasıyla, fotoğraf gibi görüyor."],
    ["Şantiye listesindeki kapılar tek tek yazılıyor.", "Excel listesini içe alın; her kapı kendi ölçüsüyle projeye girer."],
  ] as [string, string][],

  senUst: "Satış görüşmesinde",
  senBaslik: 'Üç adımda <span class="t">“tamam, bunu yapın”</span> dedirtin',
  adimlar: [
    ["Ölçüyü girin", "Kasa içi genişlik, yükseklik ve duvar kalınlığı; hazır ölçüler tek tıkla. Kapı türünü seçin, 3B kapı parça parça kurulsun."],
    ["Kaplamayı müşteriyle seçin", "Ceviz mi, antrasit mi, meşe mi? Render penceresinde müşteriniz kapısını duvarda görür; beğendiği görüntüyü PNG olarak alır."],
    ["Teklifi verin", "İskonto, montaj, nakliye, kapora, taksit ve teslim süresiyle teklif PDF'i. Kâr yüzdeniz sizde kalır, müşteri yalnız satış fiyatını görür."],
  ] as [string, string][],

  uretUst: "Atölyeye döndüğünüzde",
  uretBaslik: 'Üretim kâğıdı <span class="t">çoktan hazır</span>',
  uretGiris: "Satışta kullandığınız aynı tasarımdan atölyenin bütün çıktısı alınır; kimse ölçüyü yeniden yazmaz.",

  detayUst: "Detayda da eksik yok",

  paketUst: "Lisansla birlikte",
  paketBaslik: '25.000 TL’ye <span class="t">neler alıyorsunuz?</span>',
  paket: [
    ["Satış", ["Fotoğraf gibi render: gerçek zamanlı ve ışın izleme", "Teklif PDF'i: iskonto, taksit, kâr gizli", "Firma broşürü ve katalog: 5 tema, 300 dpi"]],
    ["Tasarım", ["8 kapı türü: menteşeli, çift kanat, sürme, pivot, katlanır…", "Kasa, pervaz ve kanat; kendi profilinizi çizin", "168 kol modeli, RAL renkleri ve 38 dekor"]],
    ["Üretim", ["A3 pafta: PDF ya da DXF", "Kesim listesi ve stok planı, fire yüzdesiyle", "CNC kodu ve barkodlu parça etiketi"]],
    ["Proje", ["Çok kapılı proje ve birleşik pafta", "Excel şantiye listesinden içe alma", "Şantiye ölçüsü ve üretim aşaması takibi"]],
  ] as [string, string[]][],
  riskBaslik: "Önce deneyin, sonra karar verin.",
  riskMetin: "5 günlük demoda bütün özellikler açık. Kendi kapınızı çizin, çıktıları kendi atölyenizde görün.",
  hesapBaslik: "Kapı başına ne kadar?",
  hesapSoru: "Yılda kaç kapı üretiyorsunuz?",
  hesapSonuc: "Kapı başına lisans bedeli",
  hesapNot: "Yıllık lisans bedeli ÷ yıllık kapı sayınız.",

  sCagriBaslik: "Bir sonraki müşteriniz kapısını görerek imza atsın.",
  sCagriGiris: "5 günlük demo bütün özellikleriyle açık. WhatsApp'tan yazın, kurulum dosyası size gönderilsin.",

  /* Kapı türleri (kullanıcı, 30 Ara: "program içerisindeki kapı türlerini mutlaka gösterelim").
     Görseller programın render penceresinden (beyaz stüdyo). [ad, açıklama, görsel] */
  turUst: "Kapı türleri",
  turBaslik: 'Hangi kapıyı yapıyorsanız, <span class="t">programda karşılığı var</span>',
  turGiris: "Açılım türünü tek tıkla değiştirin; kasa, pervaz, donanım, pafta, kesim listesi ve teklif yeni türe göre kendiliğinden kurulur.",
  turler: [
    ["Menteşeli tek kanat", "En çok yapılan iç kapı. Sola ya da sağa açılır; menteşe tipi yaprak, anuba ya da gizli.", "ks-tur-tek"],
    ["Çift kanat", "Geniş geçişler için iki kanat; tek tıkla tek kanattan çifte geçilir.", "ks-tur-cift"],
    ["Sürme · duvar önü", "Kanat duvarın önündeki rayda kayar. Duvar içi (kaset) seçeneği de var.", "ks-tur-surme"],
    ["Monoblok sürme", "Kutulu sürme: ray, kanadın üstündeki kutunun içinde kalır.", "ks-tur-monoblok"],
    ["Pivot", "Kanat yandaki menteşeler yerine bir eksen üzerinde döner.", "ks-tur-pivot"],
    ["Katlanır", "Kanat katlanarak açılır; dar geçişlerde yer kazandırır.", "ks-tur-katlanir"],
    ["Camlı kanat", "Cam türü şeffaf, buzlu, temperli, lamine ya da füme.", "ks-tur-camli"],
    ["Panelli / işlemeli", "Kemerli panel, kareler, derz, göbek + kordon… hazır desenler ya da kendi çiziminiz, CNC koduyla.", "ks-tur-panelli"],
  ] as [string, string, string][],

  /* Önemli kapı ayarları — programın sol panelindeki başlıklar ve düğmeler (0.9.11). [başlık, açıklama, seçenekler] */
  ayarUst: "Önemli kapı ayarları",
  ayarBaslik: 'Atölyenin sorduğu her ölçü <span class="t">tek panelde</span>',
  ayarGiris: "Sol paneldeki her ayar modeli, paftayı, kesim listesini ve teklifi aynı anda değiştirir. Aşağıdaki seçenekler programdaki düğme ve listelerden alındı.",
  ayarlar: [
    ["Ölçüler", "Kasa içi genişlik ve yükseklik, duvar kalınlığı; hazır ölçüler tek tıkla.", ["700", "800", "900", "1000", "2000", "2100", "2200 mm"]],
    ["Şantiye ölçüsü", "Kaba açıklık üç yükseklikte ve üç yerde ölçülür, şakül ve terazi sapması yazılır; kasa en dar yere göre seçilir.", ["Alt / orta / üst", "Sol / orta / sağ", "Şakül + terazi", "Ölçüleri kapıya uygula"]],
    ["Açılım", "Kapı türü, kanat sayısı ve açılış yönü.", ["Menteşeli", "Sürme", "Pivot", "Katlanır", "Tek kanat", "Çift kanat", "Sola / sağa açılır"]],
    ["Kasa", "Hazır ya da kendi çizdiğiniz profil, köşe birleşimi; piyasada en çok kullanılan L kasa.", ["Lambalı 42×100", "Düz 42×100", "Geniş 55×140", "Profili çiz", "Gönye (45°)", "Düz birleşim", "L kasa"]],
    ["Pervaz", "Hangi yüzde pervaz olacağı, genişliği ve başlığın yüksekliği.", ["İki yüz", "İç", "Dış", "Yok", "60–150 mm", "Yüksek başlık", "Tavana kadar"]],
    ["Kanat", "Kalınlık, kenar işlemi, kanat yapısı ve iç dolgu.", ["40 / 44 / 50 mm", "Keskin", "Pah", "Yuvarlat", "Masif", "Çerçeveli + levha", "Camlı kanat", "Kâğıt petek / okal / XPS"]],
    ["Eşik ve vasistas", "Kapının altı ve üstü.", ["Eşik", "Alt fitil (giyotin)", "Vasistas (üstte sabit cam)"]],
    ["Donanım", "Menteşe, kilit ve kol; föy ölçüleriyle katalogdan.", ["Yaprak / anuba / gizli menteşe", "Gömme kilit 55/72", "Karşılık delikleri", "168 kol modeli"]],
    ["Kapı sınıfı", "Gerekler birlikte seçilebilir; hiçbiri seçili değilse iç kapıdır.", ["Yangın", "Ses yalıtımlı", "Dış kapı", "Bina / daire girişi", "Kaçış yolu kapısı"]],
    ["Kaplama ve renk", "Kanat, kasa ve pervaz için ayrı ayrı kaplama; RAL renkleri ve hazır dekorlar.", ["Boya", "Lake", "Membran (PVC)", "Laminat", "Doğal ahşap", "RAL", "38 dekor"]],
    ["Aksesuarlar", "Kapıyla birlikte tasarıma eklenir.", ["Kapı kapatıcı", "Stoper", "Kapı dürbünü", "Süpürgelik"]],
  ] as [string, string, string[]][],

  /* Çıktı hikâyesi: kaydırdıkça ekran değişir. [etiket, başlık, metin, görsel] */
  cikUst: "Bir tasarım, bütün çıktılar",
  cikBaslik: 'Ölçüyü değiştirin; <span class="t">pafta, liste ve teklif</span> birlikte değişsin',
  cikGiris:
    "Kapı Stüdyosu'nda her çıktı aynı modelden okunur. Kasa genişliğini 900'den 800'e indirdiğinizde kesim listesi, pafta, CNC kodu ve teklif ayrı ayrı düzeltilmez; hepsi o an yenilenir.",
  cikislar: [
    ["3B kapı", "Gerçek katı model, parça parça", "Kasa, pervaz, kanat, menteşe, kilit ve kol gerçek katı olarak kurulur. Patlatma kaydırıcısıyla kapıyı parçalarına ayırın, her parçanın ölçüsü sağda.", "ks-ekran-patlat"],
    ["Pafta", "A3 teknik pafta, çizmeden", "Görünüş, ölçü zincirleri, büyütülmüş C / D detayları, kesitler, patlatılmış görünüş, parça çizimleri. PDF ya da DXF.", "ks-pafta-genel"],
    ["Detay", "1:1 detay ve kesitler", "Kasa–kanat birleşimi, fitil yuvası, pervaz dili; etiketler birbirinin üstüne binmez.", "ks-pafta-detay"],
    ["İskelet", "Kanadın içinde ne var?", "Seren (iç çerçeve) düzeni ve kanat iskelet paftası. Hazır seren düzenleriyle başlayın, ölçüsünü siz verin.", "ks-pafta-iskelet"],
    ["Kesim", "Kesim listesi ve stok planı", "Çıta ve levha kesim planı, fire yüzdesiyle. Kesim listesi CSV olarak dışarı.", "ks-pafta-kesim"],
    ["CNC", "Kanat yüzü için CNC kodu", "Kanal, V oyma, cep, boydan kesim ve delik. 19 takım, 10 hazır desen; çift kanatta ayna. Kavisli desenler pürüzsüz yay olarak kesilir.", "ks-ekran-isleme"],
    ["Metraj", "Metraj, donanım ve maliyet", "Çıta, levha, kenar bandı, fitil, boya yüzeyi, menteşe, kilit, kol ve işçilik; birim fiyatı yazın, tutar çıksın.", "ks-ekran-metraj"],
    ["Teklif", "Müşteri teklifi PDF", "İskonto, montaj, nakliye, kapora, taksit ve teslim süresi. Kâr yüzdesini girin, müşteri yalnız satış fiyatını görsün.", "ks-ekran-teklif"],
  ] as [string, string, string, string][],

  /* Kaplama değiştirici */
  kapUst: "Render",
  kapBaslik: 'Bu kapı <span class="t">henüz üretilmedi.</span>',
  kapGiris:
    "Render penceresi tasarımın yanında açılır. Hazır sahneyi ve kaplamayı seçin, müşteriye kapının duvarda nasıl duracağını gösterin. Gerçek zamanlı ya da ışın izlemeli; PNG olarak kaydedin.",
  kaplamalar: [
    ["ceviz", "Ceviz · Lüks giriş"],
    ["antrasit", "Antrasit lake · Koyu giriş"],
    ["mese", "Meşe · Akşam güneşi"],
  ] as [string, string][],
  kapEtiket: "Kaplama seç",
  kapNot: "Üç görüntü de programın render penceresinden; aynı kapı, farklı kaplama ve sahne.",

  /* Rakamlar (README'de yazılı) */
  sayilarEtiket: "Rakamlarla Kapı Stüdyosu",
  sayilar: [
    ["168", "kol modeli", "HOPPE (22) ve Häfele kataloğu (146), 3B olarak"],
    ["19", "CNC takımı", "kanal, V oyma, cep, delik"],
    ["38", "hazır dekor", "20 ahşap + 18 düz renk"],
    ["7", "görünüm stili", "gölgeli, röntgen, el çizimi, teknik çizgi…"],
    ["5", "broşür teması", "PNG 300 dpi ya da PDF"],
    ["40–90 ms", "3B yenilenme", "ölçü değişince (0.9.1'den beri)"],
  ] as [string, string, string][],

  /* Kancalar — pazarlama oturumundan; her birinin arkasında gerçek özellik var. [kanca, rozet, metin] */
  kancaUst: "Atölyede her gün yaşanan",
  kancaBaslik: 'Tanıdık geldi mi? <span class="t">Program bunun için yapıldı.</span>',
  kancalar: [
    ["Şantiyeden liste geldi. Tek tek mi yazacaksın?", "Excel", "Şantiye listesini Excel'den içe alın. “KAPI ADETİ” sütununu tanır, “İPTAL” yazan satırları atlar; her kapı projeye kendi ölçüsüyle girer."],
    ["Müşteri kârını görmesin.", "kâr %", "Kâr yüzdesini girin; teklif PDF'inde yalnız satış fiyatı görünür."],
    ["Müşteri pervazı tavana kadar istedi.", "yüksek başlık", "Pervaz başlığı aynı yükseklikte, verilen yükseklikte ya da tavana kadar; kesim listesi ve pafta buna göre."],
    ["Bobin mi alayım, plaka mı?", "yan yana", "Laminat ve membranda bobin ile plaka hesabı yan yana; hangisinin daha az fire verdiğini görün."],
    ["Ölçü şantiyede yanlış alındı.", "3 nokta", "Şantiye ölçüsü: en ve boy üç noktadan, şakul ve terazi; program net kapı ölçüsünü çıkarır. A4 ölçü formu yazdırılır."],
    ["Hangi kapı hangi aşamada?", "aşama", "Projede her kapının üretim aşaması ayrı tutulur; parça etiketleri barkod okuyucuyla okunan barkodla basılır."],
    ["Müşteri katalog istiyor.", "broşür", "Firma logonuz, profiliniz, model sayfaları, kaplama kataloğu ve iletişim sayfasıyla broşür; 5 tema, 300 dpi PNG ya da PDF."],
    ["Yangın kapısı mı soruyorlar?", "kapı sınıfı", "Yangın EI 30 / 60, ses Rw ve dış kapı sınıfı tasarımda işaretlenir. Program belge yerine geçmez; tasarımda neyin eksik olduğunu söyler."],
  ] as [string, string, string][],

  /* Özellik gezgini */
  ozUst: "Bütün özellikler",
  ozBaslik: "Kasadan teklife, atölyenin bütün işi",
  ozNav: "Özellik bölümleri",
  bolumler: [
    {
      id: "tasarim", ad: "Tasarım", baslik: "Kasa, pervaz ve kanat",
      gorsel: "ks-ekran-profil",
      maddeler: [
        "<b>Profil çizim aracı:</b> kasa ve pervaz profilini serbest çizin; her köşede iç / dış pah ve yuvarlatma. Gerçek katı model olarak kurulur.",
        "<b>L kasa:</b> piyasada en çok kullanılan 36 mm gövde, 47 mm lamba, fitil yuvası; 80 mm yüzlü, 33 mm dilli ayarlı pervaz. Genişlik 100–220 mm ya da “Duvara göre”; 45° gönye ya da düz birleşim.",
        "<b>Kanat:</b> düz, çerçeveli, camlı (1–4 bölme, cam + çıta + conta), desenli. Kanat kalınlığı, kenar bandı, fitil.",
        "<b>Seren:</b> iç çerçeve düzenleri, hazır seren kesitleri ve kanat iskelet paftası. 18+18 katlı kasa.",
        "<b>Yüksek pervaz başlığı:</b> aynı yükseklik, verilen yükseklik ya da tavana kadar.",
        "<b>Kütüphane ve favoriler:</b> hazır kapılar, kasa ve pervaz profilleri; kendi tasarımınızı kaydedin, kalple favoriye alın.",
      ],
    },
    {
      id: "acilim", ad: "Açılım ve donanım", baslik: "Her kapı tipi, gerçek donanım",
      maddeler: [
        "<b>Açılım:</b> menteşeli tek ve çift kanat, sürme (duvar önü ray ya da duvar içi kaset), pivot, katlanır, monoblok sürme.",
        "<b>Menteşe:</b> yaprak, anuba, gizli; orta menteşe konumu. Menteşe ve kilit konumları paftada.",
        "<b>Kilit:</b> DIN 18251 gömme kilit, karşılık ve dil delikleri.",
        "<b>Kol kataloğu:</b> HOPPE (22 model) ve Häfele kataloğu (146 model); kol gerçek 3B katı olarak görünür, metraja, paftaya ve STEP'e girer.",
        "<b>Menteşe / kilit marka kataloğu:</b> Simonswerk, Kale, Häfele, AGB. Veri sayfasında olmayan ölçüler “TİPİK” diye işaretlenir.",
        "<b>Aksesuar:</b> kapı kapatıcı, stoper, süpürgelik, eşik / giyotin, vasistas, kapı dürbünü; aksesuar arşivi.",
        "<b>Kapı sınıfı:</b> yangın EI 30 / 60, ses Rw, dış kapı. Program belge yerine geçmez.",
      ],
    },
    {
      id: "uretim", ad: "Üretim çıktıları", baslik: "Pafta, kesim, CNC ve etiket",
      gorsel: "ks-pafta-kesim",
      maddeler: [
        "<b>A3 pafta (PDF / DXF):</b> görünüş, ölçü zincirleri, C / D detayları 1:1, kesitler, patlatılmış görünüş, parça çizimleri, kesim listesi, stok ve levha planı, maliyet.",
        "<b>1:1 kanat detay paftası</b> ve kanat iskelet paftası.",
        "<b>CNC kodu:</b> kanat yüzleri, menteşe / kilit / alt kenarlar, kasa dikmeleri; kavisler pürüzsüz yay olarak kesilir.",
        "<b>İşleme sekmesi:</b> çizgi, çoklu çizgi, dikdörtgen, daire, yay; kanal, V oyma, cep, boydan kesim, delik. 19 takım, 10 hazır desen; kanat ölçüsü değişince desen sığar, çift kanatta aynalanır.",
        "<b>Parça etiketleri:</b> barkod okuyucuyla okunan barkod; A4 24 / 21'li ya da rulo.",
        "<b>Dışa aktarma:</b> kesim listesi CSV, toplu malzeme listesi PDF / CSV, STEP.",
      ],
    },
    {
      id: "proje", ad: "Proje ve teklif", baslik: "Çok kapılı proje, teklif ve maliyet",
      gorsel: "ks-ekran-teklif",
      maddeler: [
        "<b>Çok kapılı proje:</b> toplu metraj, stok planı, kesim CSV'si, birleşik pafta.",
        "<b>Excel şantiye listesi:</b> “KAPI ADETİ” sütunu tanınır, “İPTAL” satırları atlanır.",
        "<b>Şantiye ölçüsü:</b> üç noktadan en / boy, şakul ve terazi → net ölçü; A4 ölçü formu.",
        "<b>Teklif PDF:</b> iskonto, montaj, nakliye, kapora, taksit, teslim tarihi; kâr yüzdesi gizli kalır.",
        "<b>Maliyet:</b> kaplama türüne göre (boya, lake, membran, laminat, ahşap, ham); bobin ve plaka hesabı yan yana.",
        "<b>Üretim aşaması:</b> her kapı için ayrı takip; teslim tutanağı ve servis kayıtları.",
      ],
    },
    {
      id: "sunum", ad: "Sunum", baslik: "Render, broşür ve görünüm",
      gorsel: "ks-ekran-render",
      maddeler: [
        "<b>Render penceresi:</b> gerçek zamanlı ve ışın izleme; ışık, ortam, kaplama, kamera ve efekt ayarları; PNG.",
        "<b>Hazır sahneler:</b> lüks giriş, koyu giriş, beyaz stüdyo, koyu stüdyo, gündüz, akşam güneşi, gece spot ışık.",
        "<b>RAL renkleri</b> ve 38 hazır dekor (20 ahşap + 18 düz renk).",
        "<b>Broşür / katalog:</b> firma logosu, profil, model sayfaları, sunum paftası, kaplama kataloğu, teknik sayfa, iletişim; 5 tema, 300 dpi PNG ya da PDF.",
        "<b>7 görünüm stili:</b> gölgeli, katı, röntgen, el çizimi, tel kafes, beyaz model, teknik çizgi; duvarlı ya da duvarsız.",
      ],
    },
    {
      id: "rahat", ad: "Rahat çalışma", baslik: "İşiniz kaybolmaz",
      maddeler: [
        "<b>Otomatik kayıt:</b> her değişiklik kaydedilir; son çalışmalar listesi.",
        "<b>.kapi dosyaları</b> çift tıkla açılır.",
        "<b>Hızlı 3B:</b> parça önbelleği sayesinde ölçü değişince 3B 40–90 ms'de yenilenir.",
        "<b>Uyarılar:</b> ölçü yönetmelikle ya da kendi içinde çelişirse sağ panelde sebebiyle yazılır.",
        "<b>Türkçe ve İngilizce arayüz;</b> açık ve siyah tema.",
      ],
    },
  ] as { id: string; ad: string; baslik: string; gorsel?: string; maddeler: string[] }[],

  /* Fiyat */
  fiyatUst: "Fiyat",
  fiyatBaslik: "Bütün özellikler tek lisansta",
  fiyatAd: "Kapı Stüdyosu · Masaüstü",
  fiyatAlt: "Windows için masaüstü program",
  fiyatMaddeler: [
    "Tasarım, pafta, kesim listesi, CNC, metraj, teklif, broşür ve render",
    "Çok kapılı proje ve Excel şantiye listesi",
    "Türkçe ve İngilizce arayüz",
    "Satın almadan önce 5 günlük demo: bütün özellikler açık",
  ],
  waBtn: "WhatsApp ile satın al",
  waMesaj: "Merhaba, Kapı Stüdyosu satın almak istiyorum.",
  demoBtn: "WhatsApp'tan demo iste",
  demoMesaj: "Merhaba, Kapı Stüdyosu demosunu denemek istiyorum.",
  demoNot: "Demo 5 gün çalışır, bütün özellikler açıktır; çalışırken internet bağlantısı ister.",

  /* SSS */
  sssUst: "Sık sorulanlar",
  sssBaslik: "Aklınıza takılanlar",
  sss: [
    ["Kapı Stüdyosu kimin için?", "Kapı üreten atölyeler, fabrikalar ve iç kapı satan firmalar için. Kasa, pervaz ve kanadı tasarlayıp üretim çıktısını (pafta, kesim listesi, CNC kodu, etiket) ve satış çıktısını (teklif, broşür, render) aynı programdan alırsınız."],
    ["Fiyatı ne kadar?", `Kapı Stüdyosu masaüstü programının fiyatı <b>${FIYAT_TR}</b>, lisans <b class="altin">1 yıllık</b>. Satın almak için WhatsApp'tan yazmanız yeterli.`],
    ["Satın almadan deneyebilir miyim?", "Evet. Demo 5 gün çalışır ve 0.9.11 sürümünden beri bütün özellikleri açıktır; yalnız süresi sınırlıdır. Çalışırken internet bağlantısı ister. Demo için WhatsApp'tan yazın, kurulum dosyası size gönderilsin."],
    ["Başka bir programa ihtiyaç var mı?", "Hayır. Kendi başına çalışan bir Windows programı; tasarım, pafta, CNC kodu, teklif ve render içinde. DXF, STEP, CSV ve PDF çıktısıyla diğer programlarınıza ve makinelerinize veri verir."],
    ["CNC makinemde çalışır mı?", "Program kanat yüzleri, menteşe / kilit kenarları ve kasa dikmeleri için G-kodu yazar; freze çapı, devir, ilerleme, paso derinliği ve güvenli Z gibi ayarları siz girersiniz. Makinenize ilk kez göndermeden önce kodu kendi kontrol programınızda denemenizi öneririz."],
    ["Kendi profillerimi kullanabilir miyim?", "Evet. Profil çizim aracıyla kasa ve pervaz profilinizi noktası noktasına çizer, köşelerine pah ya da yuvarlatma verirsiniz. Kütüphaneye kaydedip bütün işlerinizde kullanırsınız."],
    ["Yangın kapısı belgesi veriyor mu?", "Hayır. Yangın EI 30 / 60, ses Rw ve dış kapı sınıfı tasarımda işaretlenir; program tasarımda neyin eksik kaldığını söyler ama test raporu ya da belge yerine geçmez."],
  ] as [string, string][],

  /* Son çağrı ve alt çubuk */
  cagriBaslik: "Bir sonraki kapıyı Kapı Stüdyosu'nda çizin.",
  cagriGiris: "5 günlük demo bütün özellikleriyle açık. WhatsApp'tan yazın, kurulum dosyası gönderilsin.",
  cubukAl: "Satın al",
  cubukDemo: "5 gün ücretsiz dene",
  galeriOnce: "Önceki",
  galeriSonra: "Sonraki",
  surumNot: `Sürüm ${SURUM}`,
};
