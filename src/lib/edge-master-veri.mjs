/**
 * Edge Master tanıtım sayfasının ortak verisi (20 Aralık 2026).
 *
 * İki yer kullanır:
 *  - src/pages/edge-master.astro         → modern tanıtım sayfası (görünen sayfa)
 *  - scripts/content/edge-master-sayfasi.mjs → src/content/pages/edge-master.json
 *    (site araması, şema verisi; sayfa rotası bu JSON'dan ÜRETİLMEZ, bkz. [...slug].astro OZEL_SAYFALAR)
 *
 * Kaynak: claudes/edge-master/docs (PROJE, OZELLIKLER, CHANGELOG).
 * Fiyat: kullanıcı, 20 Aralık 2026 — "Edge Master ücretli bir program : 10.000Tl Türkiye ücreti".
 */
export const SURUM = "0.23.0";
export const SURUM_TARIHI = "20 Aralık 2026";
/** 20 günlük deneme kurulumu (GitHub release, 42 MB; Cloudflare 25 MB dosya sınırı yüzünden sitede değil). */
export const DEMO_URL = "https://github.com/ufuksn79-design/ufuksen-site/releases/download/edge-master-0.23.0/EdgeMaster-0.23.0-Demo-Setup.exe";

/** Türkiye fiyatı (kullanıcı, 20 Aralık 2026): KDV dahil, lisans 1 yıllık. */
export const FIYAT_TR = "10.000 TL";
export const FIYAT_TR_SAYI = 10000;

/** Yurt dışı (İngilizce sayfa) fiyatı (kullanıcı, 20 Aralık 2026: "ingilizce halini hazırla ve oraya 200 dolar ekle"). */
export const FIYAT_EN = "$200";
export const FIYAT_EN_SAYI = 200;

export const SSS = [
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
    "Gerekmiyor. Ücretsiz render motoru Render Fun, Edge Master'a ücretsiz olarak eklendi; render penceresi modelin yanında açılıyor; model değiştiğinde render kendiliğinden yenileniyor ve yalnız değişen nesneler yeniden hesaplanıyor. Kamera iki tarafta da aynı anda hareket ediyor.",
  ],
  [
    "Program hangi teknolojiyle yazıldı?",
    "Geometri çekirdeği saf Rust; arayüze WebAssembly ile bağlanıyor, arayüz TypeScript ve three.js, masaüstü kabuğu Tauri 2. Geometri tek yerde yaşadığı için arayüz ile hesap birbirine karışmıyor.",
  ],
  [
    "Edge Master'ın fiyatı nedir?",
    "Edge Master ücretli bir program; Türkiye fiyatı KDV dahil <b>10.000 TL</b>, lisans <b>1 yıllık</b>. Satın almak ya da önce programı canlı görmek isterseniz iletişim sayfasından yazabilirsiniz.",
  ],
];
