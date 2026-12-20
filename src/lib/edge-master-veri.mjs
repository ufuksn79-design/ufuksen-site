/**
 * Edge Master tanıtım sayfasının ortak verisi (20 Aralık 2026).
 *
 * İki yer kullanır:
 *  - src/pages/edge-master.astro         → modern tanıtım sayfası (görünen sayfa)
 *  - scripts/content/edge-master-sayfasi.mjs → src/content/pages/edge-master.json
 *    (site araması, şema verisi; sayfa rotası bu JSON'dan ÜRETİLMEZ, bkz. [...slug].astro OZEL_SAYFALAR)
 *
 * Kaynak: claudes/edge-master/docs (PROJE, OZELLIKLER, CHANGELOG). Fiyat yazılmaz.
 */
export const SURUM = "0.22.1";
export const SURUM_TARIHI = "18 Aralık 2026";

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
    "Gerekmiyor. Render penceresi modelin yanında açılıyor; model değiştiğinde render kendiliğinden yenileniyor ve yalnız değişen nesneler yeniden hesaplanıyor. Kamera iki tarafta da aynı anda hareket ediyor.",
  ],
  [
    "Program hangi teknolojiyle yazıldı?",
    "Geometri çekirdeği saf Rust; arayüze WebAssembly ile bağlanıyor, arayüz TypeScript ve three.js, masaüstü kabuğu Tauri 2. Geometri tek yerde yaşadığı için arayüz ile hesap birbirine karışmıyor.",
  ],
  [
    "Edge Master ücretsiz mi?",
    "Hayır, Edge Master ücretli bir program olarak sunulacak. Fiyat ve satın alma bilgisi hazır olduğunda bu sayfada yayımlanacak; haber almak ya da programı görmek isterseniz iletişim sayfasından yazabilirsiniz.",
  ],
];
