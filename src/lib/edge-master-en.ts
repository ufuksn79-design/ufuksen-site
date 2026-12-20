/**
 * Edge Master landing page — ENGLISH texts (20 December 2026).
 * Translation of edge-master-tr.ts; layout in src/components/EdgeMasterSayfa.astro.
 * Price: user, 20 Dec 2026 — "ingilizce halini hazırla ve oraya 200 dolar ekle"; licence 1 year ("lisans 1 yıllık").
 * VAT was confirmed only for the TL price, so nothing is said about tax on $200.
 *
 * HONESTY NOTE: the program's interface is Turkish only. The page says so
 * (hero + FAQ) and never implies an English UI (AGENTS.md §5). Tool names are
 * given in English for readability; the English manual maps each to the
 * Turkish label on screen.
 */
import { SURUM, FIYAT_EN, FIYAT_EN_SAYI } from "./edge-master-veri.mjs";
import type { Bolum } from "./edge-master-tr";

const SURUM_TARIHI_EN = "20 December 2026";

/** Core selling point (user, 20 Dec 2026). Facts from edge-master/docs/OZELLIKLER.md + CHANGELOG. */
export const otomatik = {
  ust: "Automatic architecture",
  baslik: 'Walls, doors, windows, roofs and stairs — <span class="t">the program builds them</span>.',
  giris: "You give the dimensions, Edge Master does the rest. Every part follows architectural rules on its own: no joining corners one by one, no cutting openings, no stair maths.",
  kartlar: [
    { ad: "Walls", baslik: "Draw them, corners join themselves", metin: "Draw walls as a chain and type thickness and height once. Corners are mitred and T-junctions are automatic; curved walls with one key." },
    { ad: "Doors", baslik: "Click a wall, the door arrives with its frame", metin: "Single, double or sliding leaf; frame, architrave and handle included. If there is not enough room, the door slides to the nearest free spot and shrinks to the width that fits." },
    { ad: "Windows", baslik: "Windows from the labels on your plan", metin: "One click on a wall, or click the P 140/180 label on a PDF plan. “All openings on the plan” places every door and window of the plan in one step." },
    { ad: "Roofs", baslik: "19 roof types, eaves and pitch worked out", metin: "Hip, gable, mansard, butterfly, flat… Pick a type; the program sets the eaves and pitch from the building's span." },
    { ad: "Stairs", baslik: "Stairs that do their own maths", metin: "Click the start and drag the direction. The riser count comes from the floor height and the tread from the comfortable-stair rule (2r + t ≈ 63 cm); the stair cuts its own opening in the slab above." },
  ],
  alt: "Floor finished? “Copy floor up” moves walls, columns, slabs, stairs and openings one storey up and opens the stairwell too.",
  btn: "Try it free",
};

export const sayilar = [
  ["19", "roof types"],
  ["11", "sculpt brushes"],
  ["150", "ready-made furniture"],
  ["50", "ready-made ramps"],
  ["13", "floor patterns"],
  ["80", "undo steps"],
];

export const kolaylar: [string, string, string][] = [
  ["Drop in the PDF, get the building.", "1 command", "A floor-plan PDF, image or DXF becomes an underlay in one command; lines and text are read and the view fits from the top."],
  ["Set the scale in two clicks.", "2 clicks", "Click both ends of a known dimension on the plan and type its real length: the whole underlay snaps to scale."],
  ["Click the label, the window lands.", "1 click", "Click a <code>P 140/180</code> or <code>K 90/210</code> label on the plan and the opening is placed in the nearest wall at its own size."],
  ["Every opening, in one go.", "one step", "“All openings on the plan” places them all at once and reports how many were placed, narrowed or already there."],
  ["Draw one floor, copy it up.", "1 command", "Walls, columns, slab, stairs and openings move up a floor; the stair opening is cut automatically."],
  ["The window that won't fit gets caught.", "automatic", "If the wall is too short it warns “⚠ max X fits” before you place it; on click it slides to the nearest free spot and shrinks to fit."],
  ["Don't draw the roof — pick it.", "19 types", "Hip, gable, mansard, butterfly, flat… Overhang and pitch follow the building's span automatically."],
  ["A balcony in one click.", "1 click", "Click an exterior wall from outside: slab plus railing on three sides (glass, posts or horizontal bars)."],
  ["Don't count quantities — copy them.", "CSV", "Gross / net wall area and volume, door-window schedule, rooms, slab and roof areas; to CSV or the clipboard."],
  ["Type the size, the rest follows.", "type + Enter", "Just type, no clicking into a box: <code>3000;4000</code>, <code>2400/3+50</code>, <code>1,2m</code>. Wrong? Type a new value and the last operation is redone."],
  ["Furnish the room, nothing overlaps.", "150 pieces", "Furniture backs onto walls and never intersects; floors split into real tiles with 13 patterns, box count included."],
  ["No files to send for a render.", "Shift+R", "The render window opens next to the model; move a wall and the render refreshes by itself."],
];

export const galeri = [
  { ad: "ex-vaziyet-kuzey-yol", w: 860, h: 778, b: "Site plan — north road", a: "A 20-block housing site: terrain, road and blocks built inside the program.", genis: true },
  { ad: "ex-vaziyet-yaya-aksi", w: 860, h: 778, b: "Pedestrian axis", a: "The same site at eye level." },
  { ad: "ex-vaziyet-kus-bakisi", w: 860, h: 778, b: "Bird's-eye view", a: "Block layout and pedestrian axis from above." },
  { ad: "ex-tip-a-on", w: 860, h: 778, b: "Type A — front", a: "Basement + ground + 1 floor; walls, openings and balconies are smart objects." },
  { ad: "ex-tip-a-arka", w: 860, h: 778, b: "Type A — rear", a: "The garden side of the same block type." },
  { ad: "ex-akiskan-yakin", w: 860, h: 778, b: "Fluid cladding — close-up", a: "Timber louvre façade shaped in Sculpt mode." },
  { ad: "ex-akiskan-genel", w: 860, h: 778, b: "Fluid cladding — overview", a: "Architectural mass and free form in one scene." },
  { ad: "ex-vaziyet-bati-merdiven", w: 860, h: 778, b: "West stairs", a: "Looking from the west stairs down the pedestrian axis." },
  { ad: "ex-vaziyet-genel", w: 860, h: 778, b: "Site — overview", a: "The 20 blocks lined along the road." },
];

export const mimari: Bolum[] = [
  {
    id: "architectural-tools",
    ust: "Structure",
    baslik: "Smart walls, doors, windows and columns",
    giris: "Walls, columns, slabs and roofs are parametric: change a size and the core rebuilds them, corners mitre, slabs and roofs follow the walls. Drag a vertex by hand and the object turns into plain geometry — you can leave the parametric world whenever you like.",
    araclar: [
      ["Wall", "W", "Chain drawing; click the first point to close. <code>20;270</code> thickness;height. Tab for alignment, ↑ for a curved wall. Corners and T-joints are automatic."],
      ["Door", "D", "Click a wall, then the swing side. <code>90;210</code>. Single, double, sliding, glass sliding; frame, casing, handle."],
      ["Window", "N", "One click on a wall. <code>120;120;90</code> width;height;sill. Single, double, sliding, fixed; marble sill."],
      ["Column", "Y", "Column aligned to the wall (9 grip points, <code>30x50</code>); multi-click for a shear wall."],
      ["Cut wall", "X", "Two clicks or a typed length opens a gap in the wall."],
      ["Edit", "J", "Drag a corner and connected walls follow; slide or resize doors and windows from their edge."],
      ["Balcony / terrace", "—", "Click an exterior wall from outside: slab + railing on three sides (glass, posts, bars). <code>300;120</code>."],
      ["Fit warning", "—", "If there is no room the preview says “⚠ max X fits”; the opening slides to the nearest free spot and shrinks to fit."],
    ],
    gorsel: { ad: "em-mimari-menu", w: 960, h: 600, alt: "Edge Master Architecture menu open", not: "The Architecture menu: wall, door, window, column, slab, 19 roof types, quantities, room labels, glass balcony, stairs, railing, beam." },
    renk: "mimari",
  },
  {
    id: "plan-to-model",
    ust: "Plan to model",
    baslik: "From a PDF floor plan to a building in six steps",
    giris: "The biggest time-saver. Use your plan as an underlay and draw over it; the program reads the opening labels on the plan for you.",
    adimlar: [
      "<b>Import plan</b> — PDF, JPG / PNG or DXF. In a PDF the vector lines and text are read, the page image becomes a faded background.",
      "<b>Scale the underlay</b> — click both ends of a known dimension and type its real length (<code>556cm</code>).",
      "<b>Split plan</b> — box one of the plans on the same sheet; it becomes its own underlay.",
      "<b>Move underlay</b> — drops to the selected floor's level so floor plans stack.",
      "<b>Openings from labels</b> — click a <code>P 140/180</code>, <code>K 90/210</code>, <code>SK 200/250</code> or <code>PK 90/220</code> label and it goes into the nearest wall. “All openings on the plan” does them all in one step.",
      "<b>Copy floor up</b> — walls, columns, slab, stairs and openings go up a floor; the stair opening is cut automatically.",
    ],
    gorsel: { ad: "em-arac-cubugu", w: 164, h: 715, alt: "Edge Master vertical architecture toolbar", not: "The vertical toolbar: Selection, Plan to model, Structure, Drawing, Transform, Solid (labels shown in Turkish).", dikey: true },
    renk: "mimari",
  },
  {
    id: "slabs-roofs",
    ust: "Slabs, roofs and quantities",
    baslik: "19 roof types and one-click quantities",
    giris: "Ground and upper slabs per building; roof overhang and pitch follow the building's span automatically.",
    maddeler: [
      "<b>19 roof types:</b> hip, valley hip, gable, box gable, mono-pitch, butterfly, mansard, gambrel, saltbox, half-hip, pyramid, hexagonal, cross hip, intersecting hip, combined, lean-to, Dutch gable, flat and custom.",
      "Overhang 40 / 50 / 60 cm; ridge at most 4.5 m. <b>Roof from selected face</b> and <b>columns at corners</b> in one command.",
      "<b>Quantities:</b> gross / net wall area and volume, door-window schedule, rooms, slab, roof plan and surface area, columns — to CSV or clipboard.",
      "<b>Room labels:</b> closed rooms are tagged with their area.",
    ],
    gorsel: { ad: "ex-kat-plani-aksam", w: 1029, h: 1286, alt: "Evening render of a furnished floor plan drawn in Edge Master", not: "The program's own sample: furnished floor plan, evening light.", dikey: true },
    renk: "mimari",
  },
  {
    id: "interior-modules",
    ust: "Interior modules",
    baslik: "Furniture, floors, ramps, terrain and garden walls built in",
    giris: "Ready libraries that run as their own windows inside the program — no extra plug-in or program needed.",
    araclar: [
      ["Furniture library", "Shift+T", "150 pieces in 25 categories. Backs onto walls, never intersects, keeps a 3 cm gap to walls."],
      ["Floor Studio", "Shift+L", "Splits a slab into real pieces with 13 patterns — parquet, tile, herringbone; quantities and box count."],
      ["Ramp Studio", "—", "50 ready ramps: accessibility, parking (straight, curved, spiral, helix) and architectural ramps."],
      ["SurfaceFun", "—", "Flatten an area on terrain (with sloped edges), inclined plane, smoothing, cover and holes."],
      ["Garden Wall", "—", "13 wall characters, stepped garden walls on slopes, piers, copings and 6 ready garden gates."],
      ["Glass balcony", "—", "Folding glass system on top of railing / parapet walls; no overlaps at corners."],
      ["Cloth simulation", "Shift+C", "Tablecloth, blanket, curtain, flag; live in the scene, “Bake” makes it permanent."],
    ],
    gorsel: { ad: "em-arayuz", w: 960, h: 600, alt: "Edge Master interface with a furnished floor plan", not: "The main interface: menus and mode switch on top, vertical toolbar on the left, hierarchy and properties on the right." },
    renk: "mimari",
  },
];

export const anaAraclar: Bolum[] = [
  {
    id: "drawing",
    ust: "Drawing and shaping",
    baslik: "From a line to a solid, by the numbers",
    giris: "A closed line becomes a face, a face becomes a solid with push/pull. Every tool snaps to geometry, guides and intersections.",
    araclar: [
      ["Line", "L", "A closed line becomes a face; a line between two edges of a face splits it."],
      ["Rectangle", "R", "Drawn on a face it embeds itself; golden-ratio and square hints."],
      ["Circle / Polygon", "C", "Type the segment count, e.g. <code>48s</code>."],
      ["Arc", "A", "Two points and a bulge; snaps to a half circle."],
      ["Push / Pull", "P", "Pulls a face, pushing in cuts a recess; Ctrl for a new wall."],
      ["Offset", "I", "Even margin from the edges: frames, casings."],
      ["Lathe", "V", "Profile + axis: vase, column, dome, arch."],
      ["Follow", "—", "Sweeps a profile around a face or along an edge chain."],
      ["Move / Rotate / Scale", "M / Q / S", "Ctrl to copy; <code>5x</code> array, <code>/4</code> divide between."],
      ["Eraser · Paint · Measure", "E · K · T", "Erases and merges flat faces; 14-colour palette; X/Y/Z measurement."],
    ],
    renk: "mimari",
  },
  {
    id: "sculpt",
    ust: "Sculpt mode",
    baslik: "Knead a cube like dough",
    giris: "Press <kbd>Tab</kbd> for Sculpt mode: the accent turns coral and the left bar becomes sculpt brushes. “Convert to sculpt” densifies an architectural box without changing its shape.",
    araclar: [
      ["Grab", "G", "Grabs and pulls the surface."],
      ["Draw", "D", "Raises as you draw, Ctrl to carve."],
      ["Inflate", "U", "Inflates like a balloon."],
      ["Smooth", "H", "Removes bumps."],
      ["Flatten", "F", "Lays the area onto an average plane."],
      ["Pinch", "N", "Sharp ridge."],
      ["Crease", "X", "Thin groove or ridge."],
      ["Extrude", "E", "Extrudes selected faces along their normal."],
      ["Mask", "Y", "Locks the painted area."],
      ["Vertex paint", "P", "Paints colour onto the surface."],
      ["Knife", "J", "Splits a face by clicking edge to edge."],
    ],
    maddeler: [
      "Symmetry X / Y / Z; brush tip soft, hard, flat, noise or striped.",
      "Smooth subdivide (Catmull-Clark), remesh, fill holes, bridge, edge bevel.",
      "Live modifiers: mirror, subdivide, smooth, array, thickness, remesh — “Apply to mesh” to make them permanent.",
    ],
    gorsel: { ad: "em-hamur-modu", w: 960, h: 600, alt: "Edge Master sculpt mode with sculpt brushes", not: "Sculpt mode: the interface turns coral, sculpt brushes on the left; vertex / edge / face / object selection on top." },
    renk: "hamur",
  },
  {
    id: "render",
    ust: "Free render engine",
    baslik: "Render Fun built in — free",
    giris: "Our free render engine <b>Render Fun</b> has been added to Edge Master at no extra cost, and it runs very efficiently there: because it knows the model, it only recomputes what changed. The orange <b>Render</b> button (<kbd>Shift+R</kbd>) opens it beside the model — no second program, no export, no file shuffling.",
    maddeler: [
      "When the model changes the render refreshes half a second later; only the changed objects are recomputed.",
      "The camera is linked both ways: orbit in the render window and the model view follows.",
      "Tabs: <b>Light, Material, Library, Camera, Quality, Colour, Detail, Mix</b> and Settings.",
      "Light moods (day, overcast, sunset, night), one-click beautify, material wizard, presentation output.",
      "Stepped quality; <b>Smart Check</b> audits the scene. A light mode kicks in if GPU memory runs short.",
      "10 sky environments (HDRI) included; output PNG or JPG.",
    ],
    gorsel: { ad: "em-render-fun", w: 960, h: 600, alt: "Edge Master render window next to the model", not: "Model on the left, live render on the right; section tabs on the right edge, light moods and quality steps below." },
    renk: "render",
  },
  {
    id: "measurements",
    ust: "Measurement box",
    baslik: "What you type is what you get",
    giris: "Sizes are typed straight in, no clicking into a field: <code>1200</code> · <code>1,2m</code> · <code>45cm</code> · <code>5'6\"</code> · <code>2m 30cm</code> · <code>2400/3+50</code> · <code>3000;4000</code> · <code>4m x 3m</code> · <code>48s</code>",
    maddeler: [
      "<b>Fix a finished operation:</b> type a new value after a push/pull and the last operation is redone with it.",
      "<b>Array copy:</b> after copying, <code>5x</code> makes five copies, <code>/4</code> puts four equal steps between.",
      "<b>Size from the panel:</b> type into the X/Y/Z box and the object takes that exact size (Shift+Enter keeps proportions).",
      "Units mm, cm, m, inch, feet; hover an edge for its length, a face for its area. Decimal separator is the comma.",
    ],
    renk: "mimari",
  },
  {
    id: "views",
    ust: "Views and camera",
    baslik: "Four viewports, six display modes",
    giris: "One, two or four viewports; the quad layout is Top, Front, Right and Perspective. Each viewport has its own display mode and grid.",
    maddeler: [
      "Display modes: shaded, shaded + wire, white model, sculpt light, X-ray, wireframe (<kbd>Alt+1…6</kbd>).",
      "Notebook grid: squares / lines / dots, cell size 1 mm – 1 m; thins out as you zoom away.",
      "Field of view (<kbd>Z</kbd>): wide views in tight rooms, and the render uses the same angle.",
      "Camera bookmarks <kbd>Ctrl+1…4</kbd>; isolate selection <kbd>/</kbd>; view history <kbd>Alt+Z</kbd>.",
    ],
    gorsel: { ad: "em-dort-pencere", w: 960, h: 600, alt: "Edge Master four-viewport layout", not: "Four viewports (Alt+W): Top, Front, Right and Perspective at once." },
    renk: "mimari",
  },
  {
    id: "solids",
    ust: "Solids and organisation",
    baslik: "Booleans, arrays, hierarchy and groups",
    giris: "So you never lose track as the scene grows.",
    maddeler: [
      "<b>Boolean:</b> union, subtract, intersect, trim, split — result live in the scene; with a <b>live link</b> it updates as the cutter moves.",
      "<b>Array</b> (<kbd>Ctrl+Shift+A</kbd>): linear, radial (chairs around a table) and grid.",
      "<b>Hierarchy panel:</b> type folders, eye and lock icons, search, right-click menu.",
      "Nested <b>groups</b> (<kbd>Ctrl+G</kbd>); guide lines; an “adjust last operation” panel.",
    ],
    gorsel: { ad: "em-model-menu", w: 960, h: 600, alt: "Edge Master Model menu", not: "Model menu: array, lathe, convert to sculpt, smooth subdivide, mirror, paint bucket, cloth simulation." },
    renk: "hamur",
  },
  {
    id: "files",
    ust: "Files and safety net",
    baslik: "Export, auto-backup, 80 undo steps",
    giris: "Your model is never locked inside the program.",
    maddeler: [
      "<b>.edge scene file:</b> includes settings, camera bookmarks and viewport layout.",
      "<b>Export</b> (<kbd>Ctrl+E</kbd>): PNG, JPG, GLB, OBJ, STL; images 1K – 8K, re-rendered tile by tile.",
      "<b>GLB:</b> metres and Y-up; groups, colours and glass preserved.",
      "Automatic backup every 20 seconds; saves go to a temporary file first, so the old file is never corrupted.",
    ],
    renk: "mimari",
  },
  {
    id: "help",
    ust: "Help centre",
    baslik: "Type what you want to do",
    giris: "<kbd>F1</kbd> opens the help centre and lists matching tools and commands. “Go there” opens the menu and flashes the right item, “Run” does the job directly. Plus a <kbd>Ctrl+K</kbd> command palette and step-by-step hints in the status bar.",
    gorsel: { ad: "em-yardim-merkezi", w: 960, h: 600, alt: "Edge Master help centre", not: "F1 help centre: pick a topic, step-by-step guide on the right; the link shows where the command lives in the menu." },
    renk: "mimari",
  },
];

export const SSS: [string, string][] = [
  [
    "What exactly does Edge Master do?",
    "Two jobs in one: easy architectural modelling, as simple as drawing a plan (walls, doors, windows, columns, slabs, roofs), and fine vertex/face-level editing — sculpt brushes that let you knead a cube like dough. Tab switches between them.",
  ],
  [
    "Is the interface in English?",
    "Not yet — the program's interface is currently in Turkish. The English user manual gives every tool and button with its Turkish on-screen label, e.g. <em>Wall (\"Duvar\")</em>, so you can follow along.",
  ],
  [
    "Does it need any other software?",
    "No. It is a standalone desktop program; its own Rust core computes the geometry and the render window is built in. To take the model elsewhere there is OBJ, STL and GLB export.",
  ],
  [
    "I have a floor plan PDF. Is that useful?",
    "Yes — that's where it saves the most time. The PDF becomes an underlay (vector lines and text are read), you set the scale with two clicks and draw walls over it. Click opening labels such as \"P 140/180\" on the plan and windows and doors are placed automatically.",
  ],
  [
    "How do I enter dimensions?",
    "By typing, without clicking anywhere. <code>1200</code>, <code>1,2m</code>, <code>45cm</code>, <code>5'6\"</code>, <code>2400/3+50</code>, <code>3000;4000</code>, <code>48s</code> all work. Type a new value even after an operation and it is redone with that value.",
  ],
  [
    "Do I need a separate program to render?",
    "No. Our free render engine Render Fun is included in Edge Master at no extra cost; the render window opens beside the model; when the model changes the render refreshes by itself and only the changed objects are recomputed. The camera moves on both sides at once.",
  ],
  [
    "How much does Edge Master cost?",
    "Edge Master is paid software: <b>$200</b> for a <b>1-year licence</b>. To buy it, or to see the program live first, write via the contact page.",
  ],
];

export const u = {
  dil: "en" as const,
  yol: "/en/edge-master",
  karsiYol: "/edge-master",
  iletisim: "/en/contact",
  title: "Edge Master — Architectural & Free-Form 3D Modelling Software",
  description:
    "Edge Master: architectural modelling as easy as drawing a plan, vertex and face-level sculpt brushes, PDF plan to model and a built-in render window. $200.",
  ana: "Home",
  anaUrl: "https://www.ufuksen.com/en/",
  ustHero: "3D modelling software for architects and interior designers",
  h1: 'Build like you <span class="t">draw a plan</span>, shape like <span class="c">dough</span>.',
  heroGiris:
    "Draw the walls; the program builds the doors, windows, roofs and stairs. Smart architectural modelling with quantities; vertex and face-level sculpt brushes; PDF plan to model and a live render right next to the model. All in one window. (Interface currently in Turkish — the English manual maps every button.)",
  btnOzellik: "Explore features",
  btnFiyat: "Pricing",
  meta: `v${SURUM} · ${SURUM_TARIHI_EN} · Windows · Rust core`,
  rozet: `Price: ${FIYAT_EN} per year`,
  fiyatSure: "/ year",
  rozet2: "Free render engine included",
  heroAlt:
    "A three-storey house project open in Edge Master: glass-railed balconies, entrance stairs, architecture toolbar on the left, hierarchy panel on the right",
  heroNot: "The program's newest sample: a 48-object three-storey house in Architecture mode.",
  sayilarEtiket: "Edge Master in numbers",
  modUst: "Two modes, one program",
  modBaslik: "Press Tab and the program changes character",
  modlar: [
    ["Architecture", "Smart objects driven by dimensions", "Walls, doors, windows, columns, slabs, roofs. Change a size and the building rebuilds itself; neighbouring walls mitre at the corners."],
    ["Sculpt", "Free form at vertex, edge and face level", "11 sculpt brushes, symmetry, masking and live modifiers. A fluid façade on top of an architectural mass, in the same scene."],
  ],
  kolayUst: "How easy is it for an architect?",
  kolayBaslik: 'On the way from plan to building, the program does the <span class="t">tedious work</span>',
  kolayGiris:
    "Measuring walls one by one, placing windows floor by floor, counting quantities by hand… Edge Master cuts each of these down to a few clicks. The badge on the right tells you how many steps it takes.",
  ornekUst: "Latest samples",
  ornekBaslik: "Drawn in the program, rendered in the program",
  ornekGiris: "Every image below comes from Edge Master's own sample files: both the model and the render were made inside the program.",
  aksam: "Evening",
  gece: "Night",
  aksamAlt: "Furnished floor plan, evening render",
  geceAlt: "Furnished floor plan, night render",
  kiyasEtiket: "Compare evening and night renders",
  kiyasNot: "Same floor plan, same camera: drag the line — evening light on the left, night on the right.",
  ozUst: "Features",
  ozBaslik: "Architectural tools first, then the other main tools",
  ozNav: "Feature sections",
  grupA: ["Architectural tools", "For building: structural elements, plan to model, roofs and quantities, interior modules."],
  grupB: ["Other main tools", "Modelling, sculpt, render, measurements, views, organisation, files and help."],
  tekUst: "Under the hood",
  tekBaslik: "Pure Rust core, fluid brushes",
  teknoloji: [
    ["Rust core", "Triangulation, push/pull, lathe, booleans, Catmull-Clark, sculpt brushes — geometry lives in one place."],
    ["WebAssembly", "The core is wired straight to the interface; no IPC in between, so brush strokes stay fluid."],
    ["three.js interface", "Viewports, tools and panels written in TypeScript."],
    ["Tauri 2 shell", "A native desktop program; the Rust side there only handles files."],
  ],
  fiyatUst: "Pricing",
  fiyatBaslik: "One program, every tool",
  fiyatAd: "Edge Master",
  fiyat: FIYAT_EN,
  waBtn: "Buy via WhatsApp",
  waMesaj: "Hello, I would like to buy Edge Master.",
  demoBtn: "Download free trial",
  demoNot: "Windows · 42 MB · 20 days free, no key needed · internet required on first launch",
  fiyatAlt: "1-year licence",
  kdvDahil: false,
  fiyatSayi: FIYAT_EN_SAYI,
  paraBirimi: "USD",
  bolge: "",
  fiyatMaddeler: [
    "Architectural tools: walls, doors, windows, columns, 19 roof types, quantities",
    "PDF / image / DXF plan to model, openings from labels",
    "Sculpt mode: 11 sculpt brushes and live modifiers",
    "Render Fun render engine — included free",
    "Furniture, Floor Studio, Ramp Studio, SurfaceFun, Garden Wall, cloth simulation",
    "English and Turkish PDF user manuals",
  ],
  fiyatBtn: "or use the contact form",
  fiyatNot: `Windows · version ${SURUM} · interface in Turkish`,
  kilUst: "User manual",
  kilBaslik: "English and Turkish manuals, free to download",
  kilTr: ["Türkçe Kullanım Kılavuzu", `Sürüm ${SURUM} · A4 PDF · 13 bölüm · kısayol cetveli`, "PDF indir ↓"],
  kilEn: ["English User Manual", `Version ${SURUM} · A4 PDF · 13 chapters · shortcut reference`, "Download PDF ↓"],
  kilNot: 'The English manual gives each on-screen label as it appears in the Turkish interface, in quotes — for example <em>Wall ("Duvar")</em>.',
  sssUst: "FAQ",
  sssBaslik: "Common questions",
  cagriBaslik: "Want to see Edge Master up close?",
  cagriMetin: `Write to buy it, or to see the program live first. Price: ${FIYAT_EN} for a 1-year licence.`,
  cagriBtn: "Get in touch",
  cagriKil: "Download the manual",
  acikIsler: "Open items: per-brush dynamic topology and a code-signed installer. This page will be updated when they ship.",
  semaAciklama:
    "3D modelling software that combines architectural modelling with vertex and face-level free-form editing in one window. Written with a Rust core, WebAssembly, three.js and Tauri 2.",
  inLanguage: "en",
  rfUst: "Free render engine",
  rfBaslik: 'Render Fun is included in Edge Master <span class="t">for free</span>',
  rfMetin:
    "Our free render engine Render Fun ships inside Edge Master — nothing extra to buy or install. It runs very efficiently in Edge Master: half a second after the model changes it refreshes by itself and only recomputes the objects that changed. The camera moves in both windows together.",
  rfMaddeler: ["Free, included with Edge Master", "Only changed objects are recomputed", "Light moods, material wizard, 10 HDRIs"],
  rfBtn: "Meet Render Fun",
  rfUrl: "https://renderfun.com/en/",
  dersUst: "Lessons",
  dersBaslik: "A free 30-lesson video course",
  dersMetin: "From zero to expert: a 30-lesson video course on YouTube that walks through Edge Master step by step. The lessons are narrated in Turkish; follow along with the English manual.",
  dersListeAd: "Edge Master Türkçe Eğitim Seti (30 Ders) — Sıfırdan Uzmanlığa",
  dersBtn: "Open the playlist",
  dersOynat: "Play the lessons here",
};
