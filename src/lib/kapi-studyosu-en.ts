/**
 * Kapı Stüdyosu (Door Studio) product page — ENGLISH copy (30 December 2026).
 * Layout: src/components/KapiStudyosuSayfa.astro. Turkish: kapi-studyosu-tr.ts (same facts).
 * Price: the user gave only 25.000 TL; no USD price was given, so the TRY price is shown.
 * VAT and licence term not given by the user: not written.
 * RULE: the site never says which technology the program is built with.
 */
import type { u as UTR } from "./kapi-studyosu-tr";
import { SURUM, FIYAT_EN, FIYAT_TR_SAYI } from "./kapi-studyosu-veri.mjs";

export const u: typeof UTR = {
  dil: "en",
  yol: "/en/door-studio",
  karsiYol: "/kapi-studyosu",
  title: "Door Studio — Door Design, Shop Drawings, Cutting Lists and CNC Software",
  description:
    "Door Studio (Kapı Stüdyosu): design the frame, architrave and leaf; get shop drawings, cutting lists, CNC code, quantities, cost and customer quotes in one click. Desktop software for door makers.",
  semaAciklama:
    "Desktop design and production software for door makers: frame, architrave and leaf design, A3 shop drawings, cutting lists, CNC G-code, quantities, cost, quotes, brochures and rendering.",
  ana: "Home",
  anaUrl: "https://www.ufuksen.com/en/",
  inLanguage: "en",
  paraBirimi: "TRY",
  fiyatSayi: FIYAT_TR_SAYI,
  fiyat: FIYAT_EN,
  lisans: "1-year licence",
  surum: SURUM,

  ustHero: "Desktop software for door makers",
  h1: 'Draw the door once. <span class="t">All the workshop paperwork</span> follows.',
  heroGiris:
    "Design the frame, architrave and leaf to size; shop drawings, cutting list, CNC code, quantities, cost and the customer quote all come from the same design. Show your customer a photo-like image of a door that hasn't been made yet.",
  zincir: ["Size", "3D door", "Drawings", "Cutting list", "CNC", "Quote"],
  btnDemo: "Request a demo",
  btnAl: "Buy",
  btnFiyat: "See price",
  heroAlt: "Door Studio render window: walnut veneer door, wall sconces and a potted plant",
  heroNot: "Captured from the program's render window.",
  kapiAc: "Open or close the door",
  kapiIpucu: "Click the door to open or close it.",
  yuzenler: [["ks-pafta-genel", "A3 drawings"], ["ks-ekran-isleme", "CNC G-code"], ["ks-pafta-kesim", "Cutting plan"], ["ks-ekran-teklif", "Quote PDF"]],
  serit: ["Frame", "Architrave", "Leaf", "L frame", "Inner frame", "Profile drawing", "A3 drawings", "DXF", "STEP", "Cutting list", "CNC G-code", "Barcode labels", "Quantities", "Cost", "Quote PDF", "Brochure", "Render", "RAL", "HOPPE", "Häfele", "Excel site list", "Site measurement"],
  rozet: `${FIYAT_EN} · Windows`,

  sHeroUst: "Design & production software for door makers",
  sH1: 'Let your client see the door <span class="t">before it is built</span> — and get the quote before leaving the table.',
  sHeroGiris: "Enter the size, pick the finish. A photo-like render, the quote PDF, A3 shop drawings, the cutting list and CNC code all come from the same design. Sell with the door, not with paper.",
  sBtnDemo: "Try free for 5 days",
  sBtnFiyat: "See the price",
  sGuven: ["Every feature unlocked in the 5-day demo", "English & Turkish interface", "Windows desktop software"],

  kanitUst: "All from the program, all from one door",
  kanitBaslik: 'One design. <span class="t">Six outputs.</span>',
  kanitGiris: "None of the images below is a mock-up; all come straight from Door Studio's own screen. Click to enlarge.",
  kanitlar: [
    ["Render", "ks-render-antrasit"],
    ["3D model", "ks-ekran-patlat"],
    ["A3 drawing", "ks-pafta-genel"],
    ["Cutting plan", "ks-pafta-kesim"],
    ["CNC code", "ks-ekran-isleme"],
    ["Quote PDF", "ks-ekran-teklif"],
  ],
  kapat: "Close",

  osUst: "In the workshop today",
  osBaslik: 'Don’t spend your craft on <span class="t">paperwork</span>',
  osOnce: "Today",
  osSonra: "With Door Studio",
  os: [
    ["Every size change means redrawing the shop drawing.", "Change the size; the A3 drawing updates itself. PDF or DXF."],
    ["The cutting list lives in Excel; one wrong number wastes a frame.", "Cutting list and stock plan are read from the model, with waste percentage."],
    ["CNC code is prepared in another program, by another person.", "CNC code for the leaf face comes from the same design, with true arcs (G2 / G3)."],
    ["The quote goes out days later; meanwhile the client asks another shop.", "The quote PDF is ready with the design: discount, instalments, delivery time. Your margin stays hidden."],
    ["The client tries to imagine the door from a catalogue.", "They see their own door in their own finish, like a photo."],
    ["Doors from the site list are typed in one by one.", "Import the Excel list; each door enters the project with its own size."],
  ],

  senUst: "In the sales meeting",
  senBaslik: 'Three steps to <span class="t">“OK, make this one”</span>',
  adimlar: [
    ["Enter the size", "Clear frame width, height and wall thickness; ready sizes in one click. Pick the door type and the 3D door builds part by part."],
    ["Pick the finish with your client", "Walnut, anthracite or oak? In the render window your client sees the door on the wall and takes the image they like as a PNG."],
    ["Give the quote", "A quote PDF with discount, installation, delivery, deposit, instalments and lead time. Your margin stays with you; the client only sees the selling price."],
  ],

  uretUst: "Back in the workshop",
  uretBaslik: 'The production paperwork is <span class="t">already done</span>',
  uretGiris: "Every workshop output comes from the same design you used in the sale; nobody retypes a size.",

  detayUst: "No detail left out",

  paketUst: "Included with the licence",
  paketBaslik: 'What do you get for <span class="t">25,000 TRY?</span>',
  paket: [
    ["Sales", ["Photo-like render: real-time and ray-traced", "Quote PDF: discount, instalments, hidden margin", "Company brochure and catalogue: 5 themes, 300 dpi"]],
    ["Design", ["8 door types: hinged, double, sliding, pivot, folding…", "Frame, architrave and leaf; draw your own profile", "168 handle models, RAL colours and 38 decors"]],
    ["Production", ["A3 drawings: PDF or DXF", "Cutting list and stock plan with waste percentage", "CNC G-code and barcoded part labels"]],
    ["Projects", ["Multi-door projects and combined drawings", "Import from an Excel site list", "Site measurement and production-stage tracking"]],
  ],
  riskBaslik: "Try first, then decide.",
  riskMetin: "Every feature is unlocked in the 5-day demo. Draw your own door and see the outputs in your own workshop.",
  hesapBaslik: "How much per door?",
  hesapSoru: "How many doors do you make a year?",
  hesapSonuc: "Licence cost per door",
  hesapNot: "Yearly licence fee ÷ your doors per year.",

  sCagriBaslik: "Let your next client sign after seeing their door.",
  sCagriGiris: "The 5-day demo has every feature unlocked. Message on WhatsApp and the installer will be sent to you.",

  turUst: "Door types",
  turBaslik: 'Whatever door you make, <span class="t">the program has it</span>',
  turGiris: "Change the opening type with one click; frame, architrave, hardware, drawings, cutting list and quote rebuild for the new type automatically.",
  turler: [
    ["Hinged single leaf", "The most common interior door. Opens left or right; leaf, barrel or concealed hinges.", "ks-tur-tek"],
    ["Double leaf", "Two leaves for wide openings; switch from single to double in one click.", "ks-tur-cift"],
    ["Sliding · wall-front", "The leaf slides on a rail in front of the wall. An in-wall (cassette) option is included.", "ks-tur-surme"],
    ["Monoblock sliding", "Boxed sliding: the rail sits inside a box above the leaf.", "ks-tur-monoblok"],
    ["Pivot", "The leaf turns on a pivot axis instead of side hinges.", "ks-tur-pivot"],
    ["Folding", "The leaf folds as it opens; saves space in narrow passages.", "ks-tur-katlanir"],
    ["Glazed leaf", "Glass type clear, frosted, tempered, laminated or tinted.", "ks-tur-camli"],
    ["Panelled / machined", "Arched panel, squares, grooves, raised panel + moulding… ready patterns or your own drawing, with CNC code.", "ks-tur-panelli"],
  ],

  ayarUst: "Key door settings",
  ayarBaslik: 'Every size the workshop asks for, <span class="t">in one panel</span>',
  ayarGiris: "Each setting in the left panel changes the model, drawings, cutting list and quote at the same time. The options below are taken from the program's own buttons and lists.",
  ayarlar: [
    ["Sizes", "Clear frame width and height, wall thickness; ready sizes in one click.", ["700", "800", "900", "1000", "2000", "2100", "2200 mm"]],
    ["Site measurement", "The rough opening is measured at three heights and three points, with plumb and level deviation; the frame is chosen for the narrowest point.", ["Bottom / middle / top", "Left / middle / right", "Plumb + level", "Apply sizes to door"]],
    ["Opening", "Door type, number of leaves and opening direction.", ["Hinged", "Sliding", "Pivot", "Folding", "Single leaf", "Double leaf", "Opens left / right"]],
    ["Frame", "Ready or self-drawn profile, corner joint; the market's most common L frame.", ["Rebated 42×100", "Flat 42×100", "Wide 55×140", "Draw profile", "Mitre (45°)", "Straight joint", "L frame"]],
    ["Architrave", "Which faces get architrave, its width and header height.", ["Both faces", "Inside", "Outside", "None", "60–150 mm", "Tall header", "Up to ceiling"]],
    ["Leaf", "Thickness, edge treatment, leaf structure and core.", ["40 / 44 / 50 mm", "Sharp", "Chamfer", "Round", "Solid", "Framed + sheet", "Glazed leaf", "Honeycomb / chipboard / XPS"]],
    ["Threshold & transom", "Below and above the door.", ["Threshold", "Drop seal", "Transom (fixed glass above)"]],
    ["Hardware", "Hinges, lock and handle from catalogues with datasheet sizes.", ["Leaf / barrel / concealed hinge", "Mortice lock 55/72", "Strike holes", "168 handle models"]],
    ["Door class", "Requirements can be combined; with none selected it is an interior door.", ["Fire", "Sound insulated", "Exterior door", "Building / flat entrance", "Escape route door"]],
    ["Finish & colour", "Separate finish for leaf, frame and architrave; RAL colours and ready decors.", ["Paint", "Lacquer", "Membrane (PVC)", "Laminate", "Natural veneer", "RAL", "38 decors"]],
    ["Accessories", "Added to the design with the door.", ["Door closer", "Stopper", "Door viewer", "Skirting"]],
  ],

  cikUst: "One design, every output",
  cikBaslik: 'Change a size; <span class="t">drawings, lists and the quote</span> change with it',
  cikGiris:
    "In Door Studio every output is read from the same model. Reduce the frame width from 900 to 800 and you don't fix the cutting list, drawings, CNC code and quote one by one; they all update at once.",
  cikislar: [
    ["3D door", "A real solid model, part by part", "Frame, architrave, leaf, hinges, lock and handle are built as real solids. Pull the explode slider to take the door apart; every part's size is listed on the right.", "ks-ekran-patlat"],
    ["Drawings", "A3 shop drawings without drafting", "Elevation, dimension chains, enlarged C / D details, sections, exploded view and part drawings. PDF or DXF.", "ks-pafta-genel"],
    ["Details", "1:1 details and sections", "Frame–leaf joint, gasket groove, architrave tongue; labels never overlap.", "ks-pafta-detay"],
    ["Skeleton", "What's inside the leaf?", "Inner frame (stile and rail) layouts and a leaf skeleton sheet. Start from ready layouts and set the sizes yourself.", "ks-pafta-iskelet"],
    ["Cutting", "Cutting list and stock plan", "Batten and sheet cutting plans with waste percentage. Cutting list out as CSV.", "ks-pafta-kesim"],
    ["CNC", "CNC code for the leaf face", "Groove, V-carve, pocket, through-cut and hole. 19 tools, 10 ready patterns; mirrored on double leaves. G-code with true arcs (G2 / G3).", "ks-ekran-isleme"],
    ["Quantities", "Quantities, hardware and cost", "Battens, sheets, edge banding, gasket, paint area, hinges, locks, handles and labour; enter unit prices, get totals.", "ks-ekran-metraj"],
    ["Quote", "Customer quote PDF", "Discount, installation, delivery, deposit, instalments and lead time. Enter your profit %, the customer sees only the sale price.", "ks-ekran-teklif"],
  ],

  kapUst: "Rendering",
  kapBaslik: 'This door <span class="t">hasn\'t been made yet.</span>',
  kapGiris:
    "The render window opens next to your design. Pick a ready scene and a finish and show your customer how the door will look on the wall. Real-time or ray traced; save as PNG.",
  kaplamalar: [
    ["ceviz", "Walnut · Luxury entrance"],
    ["antrasit", "Anthracite lacquer · Dark entrance"],
    ["mese", "Oak · Evening sun"],
  ],
  kapEtiket: "Choose a finish",
  kapNot: "All three images come from the program's render window: the same door, different finish and scene.",

  sayilarEtiket: "Door Studio in numbers",
  sayilar: [
    ["168", "handle models", "HOPPE (22) and the Häfele catalogue (146), in 3D"],
    ["19", "CNC tools", "groove, V-carve, pocket, hole"],
    ["38", "ready decors", "20 wood + 18 plain colours"],
    ["7", "view styles", "shaded, X-ray, hand-drawn, technical line…"],
    ["5", "brochure themes", "PNG 300 dpi or PDF"],
    ["40–90 ms", "3D refresh", "after a size change (since 0.9.1)"],
  ],

  kancaUst: "Every day in the workshop",
  kancaBaslik: 'Sound familiar? <span class="t">That\'s what it was built for.</span>',
  kancalar: [
    ["The site list arrived. Typing it in one by one?", "Excel", "Import the site list from Excel. It recognises the door count column and skips cancelled rows; every door enters the project with its own size."],
    ["Keep your margin out of the quote.", "profit %", "Enter your profit percentage; the quote PDF shows only the sale price."],
    ["The customer wants the architrave up to the ceiling.", "tall header", "Architrave header at the same height, a given height or up to the ceiling; cutting list and drawings follow."],
    ["Coil or sheet?", "side by side", "For laminate and membrane, coil and sheet calculations side by side; see which one wastes less."],
    ["The site measurement was off.", "3 points", "Site measurement: width and height from three points, plumb and level; the program gives the net door size. Prints an A4 measurement form."],
    ["Which door is at which stage?", "stage", "Each door in a project keeps its own production stage; part labels print with Code 128 barcodes."],
    ["The customer wants a catalogue.", "brochure", "Brochure with your logo, company profile, model pages, finishes catalogue and contact page; 5 themes, 300 dpi PNG or PDF."],
    ["Asked about fire doors?", "door class", "Fire EI 30 / 60, sound Rw and exterior door class are marked in the design. The program is not a certificate; it tells you what is missing in the design."],
  ],

  ozUst: "All features",
  ozBaslik: "From frame to quote, the whole workshop",
  ozNav: "Feature sections",
  bolumler: [
    {
      id: "tasarim", ad: "Design", baslik: "Frame, architrave and leaf",
      gorsel: "ks-ekran-profil",
      maddeler: [
        "<b>Profile drawing tool:</b> draw frame and architrave profiles freely; inner / outer chamfer and rounding on every corner. Built as a real solid.",
        "<b>L frame:</b> the most common market type — 36 mm body, 47 mm rebate, gasket groove; adjustable architrave with 80 mm face and 33 mm tongue. Width 100–220 mm or “fit to wall”; 45° mitre or straight joint.",
        "<b>Leaf:</b> flush, framed, glazed (1–4 panes, glass + bead + gasket), patterned. Leaf thickness, edge banding, gasket.",
        "<b>Inner frame:</b> stile and rail layouts, ready sections and a leaf skeleton sheet. Laminated 18+18 frame.",
        "<b>Tall architrave header:</b> same height, given height or up to the ceiling.",
        "<b>Library and favourites:</b> ready doors, frame and architrave profiles; save your own designs and heart them as favourites.",
      ],
    },
    {
      id: "acilim", ad: "Opening & hardware", baslik: "Every door type, real hardware",
      maddeler: [
        "<b>Opening:</b> hinged single and double leaf, sliding (wall-front rail or in-wall cassette), pivot, folding, monoblock sliding.",
        "<b>Hinges:</b> leaf, barrel (anuba), concealed; middle hinge position. Hinge and lock positions on the drawings.",
        "<b>Lock:</b> DIN 18251 mortice lock, strike plate and bolt holes.",
        "<b>Handle catalogue:</b> HOPPE (22 models) and the Häfele catalogue (146 models); handles appear as real 3D solids and go into quantities, drawings and STEP.",
        "<b>Hinge / lock brand catalogue:</b> Simonswerk, Kale, Häfele, AGB. Sizes not in the datasheet are marked “TYPICAL”.",
        "<b>Accessories:</b> door closer, stopper, skirting, threshold / drop seal, transom, door viewer; accessory archive.",
        "<b>Door class:</b> fire EI 30 / 60, sound Rw, exterior door. The program is not a certificate.",
      ],
    },
    {
      id: "uretim", ad: "Production", baslik: "Drawings, cutting, CNC and labels",
      gorsel: "ks-pafta-kesim",
      maddeler: [
        "<b>A3 shop drawings (PDF / DXF):</b> elevation, dimension chains, C / D details at 1:1, sections, exploded view, part drawings, cutting list, stock and sheet plan, cost.",
        "<b>1:1 leaf detail sheet</b> and leaf skeleton sheet.",
        "<b>CNC G-code:</b> leaf faces, hinge / lock / bottom edges, frame jambs; true G2 / G3 arcs.",
        "<b>Machining tab:</b> line, polyline, rectangle, circle, arc; groove, V-carve, pocket, through-cut, hole. 19 tools, 10 ready patterns; patterns refit when the leaf size changes and mirror on double leaves.",
        "<b>Part labels:</b> Code 128 barcode; A4 24 / 21 per sheet or roll.",
        "<b>Export:</b> cutting list CSV, combined material list PDF / CSV, STEP.",
      ],
    },
    {
      id: "proje", ad: "Projects & quotes", baslik: "Multi-door projects, quotes and cost",
      gorsel: "ks-ekran-teklif",
      maddeler: [
        "<b>Multi-door project:</b> combined quantities, stock plan, cutting CSV, combined drawing set.",
        "<b>Excel site list:</b> the door count column is recognised, cancelled rows are skipped.",
        "<b>Site measurement:</b> width / height from three points, plumb and level → net size; A4 measurement form.",
        "<b>Quote PDF:</b> discount, installation, delivery, deposit, instalments, delivery date; profit % stays hidden.",
        "<b>Cost:</b> by finish type (paint, lacquer, membrane, laminate, wood, raw); coil and sheet calculations side by side.",
        "<b>Production stage:</b> tracked per door; delivery note and service records.",
      ],
    },
    {
      id: "sunum", ad: "Presentation", baslik: "Rendering, brochures and views",
      gorsel: "ks-ekran-render",
      maddeler: [
        "<b>Render window:</b> real-time and ray tracing; light, environment, finish, camera and effects; PNG.",
        "<b>Ready scenes:</b> luxury entrance, dark entrance, white studio, dark studio, daylight, evening sun, night spotlight.",
        "<b>RAL colours</b> and 38 ready decors (20 wood + 18 plain colours).",
        "<b>Brochure / catalogue:</b> company logo, profile, model pages, presentation sheet, finishes catalogue, technical page, contact; 5 themes, 300 dpi PNG or PDF.",
        "<b>7 view styles:</b> shaded, solid, X-ray, hand-drawn, wireframe, white model, technical line; with or without walls.",
      ],
    },
    {
      id: "rahat", ad: "Peace of mind", baslik: "Your work is never lost",
      maddeler: [
        "<b>Autosave:</b> every change is saved; recent works list.",
        "<b>.kapi files</b> open with a double-click.",
        "<b>Fast 3D:</b> thanks to the part cache, 3D refreshes in 40–90 ms after a size change.",
        "<b>Warnings:</b> when sizes conflict with regulations or with each other, the right panel says why.",
        "<b>Turkish and English interface;</b> light and black themes.",
      ],
    },
  ],

  fiyatUst: "Price",
  fiyatBaslik: "Every feature in one licence",
  fiyatAd: "Door Studio · Desktop",
  fiyatAlt: "Desktop software for Windows",
  fiyatMaddeler: [
    "Design, drawings, cutting list, CNC, quantities, quotes, brochures and rendering",
    "Multi-door projects and Excel site lists",
    "Turkish and English interface",
    "5-day demo before you buy: every feature unlocked",
  ],
  waBtn: "Buy on WhatsApp",
  waMesaj: "Hello, I would like to buy Door Studio (Kapı Stüdyosu).",
  demoBtn: "Request a demo on WhatsApp",
  demoMesaj: "Hello, I would like to try the Door Studio (Kapı Stüdyosu) demo.",
  demoNot: "The demo runs for 5 days with every feature unlocked; it needs an internet connection while running.",

  sssUst: "FAQ",
  sssBaslik: "Common questions",
  sss: [
    ["Who is Door Studio for?", "Door workshops, factories and companies selling interior doors. You design the frame, architrave and leaf and get production output (drawings, cutting list, CNC code, labels) and sales output (quote, brochure, render) from the same program."],
    ["How much does it cost?", `Door Studio desktop software costs <b>${FIYAT_EN}</b> with a <b class="altin">1-year licence</b>. To buy, just send a WhatsApp message.`],
    ["Can I try it before buying?", "Yes. The demo runs for 5 days and, since version 0.9.11, has every feature unlocked; only the time is limited. It needs an internet connection while running. Message us on WhatsApp and the installer will be sent to you."],
    ["Do I need any other software?", "No. It is a standalone Windows program; design, drawings, CNC code, quotes and rendering are built in. DXF, STEP, CSV and PDF output passes data to your other programs and machines."],
    ["Will it work with my CNC machine?", "The program writes G-code for leaf faces, hinge / lock edges and frame jambs; you enter settings such as cutter diameter, spindle speed, feed, pass depth and safe Z. We recommend testing the code in your own control software before the first run on your machine."],
    ["Can I use my own profiles?", "Yes. With the profile drawing tool you draw your frame and architrave profile point by point and add chamfers or rounding to its corners. Save it to the library and use it in all your jobs."],
    ["Does it issue fire door certificates?", "No. Fire EI 30 / 60, sound Rw and exterior door class are marked in the design; the program tells you what is missing, but it is not a test report or certificate."],
  ],

  cagriBaslik: "Draw your next door in Door Studio.",
  cagriGiris: "The 5-day demo has every feature unlocked. Message us on WhatsApp and we'll send the installer.",
  cubukAl: "Buy",
  cubukDemo: "Demo",
  galeriOnce: "Previous",
  galeriSonra: "Next",
  surumNot: `Version ${SURUM}`,
};
