/**
 * Edge Master tanıtım sayfası için örnek görselleri WebP'ye çevirir (20 Aralık 2026).
 * Proje kökünden çalıştır: node scripts/content/edge-master-ornekler.mjs
 *
 * Kaynaklar:
 *  - edge-master/ornekler/*.png  → programın kendi örnek dosyalarından alınmış renderlar (860x778, kat planı 1029x1286)
 *  - "Proje ön ev (dış kabuk).edge" (programın en yeni örneği, 20 Kas 2026) programda açılıp
 *    1280x800 ekran görüntüsü alındı (tool-results blob'u).
 */
import sharp from 'sharp'
import path from 'node:path'
import fs from 'node:fs'

const ORN = 'C:/Users/ufuks/Documents/claudes/edge-master/ornekler'
const TR = 'C:/Users/ufuks/.claude/projects/C--Users-ufuks-Documents-claudes/75342fa0-d9a6-4a60-b033-125a2790a5fd/tool-results'
const CIK = path.join(process.cwd(), 'public', 'media', 'edge-master')

const liste = [
  [path.join(TR, 'mcp-Claude_Browser-blob-1797786814245-nn7m5u.jpg'), 'em-on-ev-model', [1280, 960, 640]],
  [`${ORN}/47763-9 Vaziyet-kuzey yol.png`, 'ex-vaziyet-kuzey-yol', [860, 560]],
  [`${ORN}/47763-9 Vaziyet-yaya aksi orta.png`, 'ex-vaziyet-yaya-aksi', [860, 560]],
  [`${ORN}/47763-9 Vaziyet-yaya aksi kus bakisi.png`, 'ex-vaziyet-kus-bakisi', [860, 560]],
  [`${ORN}/47763-9 Vaziyet-kus bakisi.png`, 'ex-vaziyet-genel', [860, 560]],
  [`${ORN}/47763-9 Vaziyet-yaya aksi bati merdiven.png`, 'ex-vaziyet-bati-merdiven', [860, 560]],
  [`${ORN}/47763-9 Tip A-on gorunus.png`, 'ex-tip-a-on', [860, 560]],
  [`${ORN}/47763-9 Tip A-arka gorunus.png`, 'ex-tip-a-arka', [860, 560]],
  [`${ORN}/Galeri - akiskan kaplama-genel.png`, 'ex-akiskan-genel', [860, 560]],
  [`${ORN}/Galeri - akiskan kaplama-yakin.png`, 'ex-akiskan-yakin', [860, 560]],
  [`${ORN}/Kat plani - ust render aksam.png`, 'ex-kat-plani-aksam', [1029, 640]],
  [`${ORN}/Kat plani - ust render gece.png`, 'ex-kat-plani-gece', [1029, 640]],
]

fs.mkdirSync(CIK, { recursive: true })
for (const [girdi, ad, boyutlar] of liste) {
  if (!fs.existsSync(girdi)) { console.log('YOK:', girdi); process.exitCode = 1; continue }
  for (const w of boyutlar) {
    const hedef = path.join(CIK, `${ad}-${w}.webp`)
    await sharp(girdi).resize({ width: w }).webp({ quality: 84 }).toFile(hedef)
    const m = await sharp(hedef).metadata()
    console.log(`${path.basename(hedef)}  ${m.width}x${m.height}  ${fs.statSync(hedef).size} bayt`)
  }
}
