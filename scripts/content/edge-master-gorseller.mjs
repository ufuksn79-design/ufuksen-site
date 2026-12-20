import sharp from 'sharp'
import path from 'node:path'
import fs from 'node:fs'

const TR = 'C:/Users/ufuks/.claude/projects/C--Users-ufuks-Documents-claudes/75342fa0-d9a6-4a60-b033-125a2790a5fd/tool-results'
const CIK = path.join(process.cwd(), 'public', 'media', 'edge-master') // proje kokunden calistir

const liste = [
  ['mcp-Claude_Browser-blob-1797613575060-zztvcm.jpg', 'em-arayuz', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613592467-lxrfs8.jpg', 'em-mimari-menu', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613601172-sx4160.jpg', 'em-model-menu', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613610259-1vaex7.jpg', 'em-hamur-modu', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613639787-azirjv.jpg', 'em-render-fun', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613654908-fc7bwe.jpg', 'em-yardim-merkezi', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613664242-su19tp.jpg', 'em-gorunum-menu', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613674688-hvuvu0.jpg', 'em-dort-pencere', [960, 640]],
  ['mcp-Claude_Browser-blob-1797613690597-be6gan.png', 'em-arac-cubugu', [164]],
]

fs.mkdirSync(CIK, { recursive: true })
for (const [kaynak, ad, boyutlar] of liste) {
  const girdi = path.join(TR, kaynak)
  if (!fs.existsSync(girdi)) { console.log('YOK:', kaynak); continue }
  for (const w of boyutlar) {
    const hedef = path.join(CIK, `${ad}-${w}.webp`)
    await sharp(girdi).resize({ width: w }).webp({ quality: 86 }).toFile(hedef)
    console.log(path.basename(hedef), fs.statSync(hedef).size, 'bayt')
  }
}
