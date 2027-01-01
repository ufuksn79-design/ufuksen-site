// Laminat: bobin mi, plaka mı? — Kapı Stüdyosu programının laminat karşılaştırmasıyla aynı sonucu veren küçük hesap.
// Yalnız kanat kaplanır (iki yüz), programın varsayılan kanadı: 40 mm kalınlık, kenar bandı yok → kaplama kenara
// da döner (her yüzde kalınlığın yarısı). Kanat ölçüsü kasa içi ölçüden: L kasada +10 / −3, düz kasada +18 / +1 mm.
// Yerleştirme programdaki gibi: boyu uzundan kısaya raflar, raf içinde dar parçalar üst üste sütun; desen yönü korunur.
// Doğrulama: _ham/kapi/hesap/karsilastir.ts programın çekirdeğiyle rastgele ölçülerde karşılaştırır.

export type KasaTuru = "L" | "duz";
export interface RuloGirdi { en: number; boy: number; pay: number; fiyat: number } // bobinde boy m, plakada mm
export interface LaminatGirdi { adet: number; genislik: number; yukseklik: number; kasa: KasaTuru; bobin: RuloGirdi; plaka: RuloGirdi }
export interface LaminatYol { miktar: number; adet: number; tutar: number; fire: number; sigmadi: boolean }
export interface LaminatSonuc { parcaEn: number; parcaBoy: number; parcaAdet: number; bobin: LaminatYol; plaka: LaminatYol }

const KANAT_KAL = 40;
const KASA_FARK: Record<KasaTuru, [number, number]> = { L: [10, -3], duz: [18, 1] };

function yerlestir(en: number, boy: number, adet: number, rEn: number, sinir: number) {
  if (en > rEn + 1e-6 || (sinir && boy > sinir + 1e-6)) return null;
  type Raf = { h: number; x: number; sutun: { w: number; ust: number }[] };
  const raflar: Raf[] = [];
  for (let i = 0; i < adet; i++) {
    let kondu = false;
    for (const r of raflar) {
      const s = r.sutun.filter((k) => k.w >= en - 1e-6 && r.h - k.ust >= boy - 1e-6).sort((m, n) => m.w - n.w)[0];
      if (s) { s.ust += boy; kondu = true; break; }
      if (r.x + en <= rEn + 1e-6 && boy <= r.h + 1e-6) { r.sutun.push({ w: en, ust: boy }); r.x += en; kondu = true; break; }
    }
    if (!kondu) raflar.push({ h: boy, x: en, sutun: [{ w: en, ust: boy }] });
  }
  const rulolar: number[] = [];
  for (const r of raflar) {
    const k = rulolar.findIndex((u) => !sinir || u + r.h <= sinir + 1e-6);
    if (k < 0) rulolar.push(r.h);
    else rulolar[k] += r.h;
  }
  return rulolar;
}

export function laminatHesap(g: LaminatGirdi): LaminatSonuc {
  const [fx, fz] = KASA_FARK[g.kasa];
  const kenar = KANAT_KAL / 2;
  const yol = (r: RuloGirdi, levha: boolean): LaminatYol & { pe: number; pb: number } => {
    const pe = g.genislik + fx + 2 * (kenar + r.pay);
    const pb = g.yukseklik + fz + 2 * (kenar + r.pay);
    const n = 2 * g.adet;
    const sinir = levha ? r.boy : r.boy * 1000;
    const l = r.en > 0 && (!levha || r.boy > 0) && n > 0 ? yerlestir(pe, pb, n, r.en, sinir) : null;
    if (!l) return { pe, pb, miktar: 0, adet: 0, tutar: 0, fire: 0, sigmadi: n > 0 && r.en > 0 };
    const uzun = levha ? l.length * r.boy : l.reduce((t, q) => t + q, 0);
    const miktar = levha ? l.length : uzun / 1000;
    return { pe, pb, miktar, adet: sinir ? l.length : 0, tutar: miktar * r.fiyat, fire: uzun ? 100 * (1 - (n * pe * pb) / (uzun * r.en)) : 0, sigmadi: false };
  };
  const b = yol(g.bobin, false);
  const p = yol(g.plaka, true);
  return { parcaEn: b.pe, parcaBoy: b.pb, parcaAdet: 2 * g.adet, bobin: b, plaka: p };
}
