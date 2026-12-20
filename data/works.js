/* ============================================================
   THE ONLY FILE YOU NORMALLY EDIT.
   - Add an image to the matching images/ folder.
   - Add (or edit) an entry below. Save. Commit. Done.
   If an image file isn't there yet, the site shows a neat
   placeholder with the title, so nothing looks broken.
   ============================================================ */

/* Your old WordPress site hosts some images. They are linked from there for now.
   Keep that site online, or replace these with local copies in images/ later. */
var WP = "https://niallcreative.wordpress.com/wp-content/uploads/";

window.SITE = {
  name: "Niall O'Hara",
  email: "niallohara82@gmail.com",
  version: "0.2",
  instagram: "https://www.instagram.com/fstoptours/",
  imdb: "https://www.imdb.com/name/nm2840689",
  linkedin: "https://www.linkedin.com/in/niallx",
  cv: "" // Leave "" to use the built-in printable CV (cv.html). Or set e.g. "assets/Niall_OHara_CV.pdf" to link your own PDF.
};

window.WORKS = {

  comics: {
    title: "Comics",
    intro: "Drawn in A3 hardback sketchbooks: blue-pencil roughs, then brush and dip-pen inks. Mostly stories about people being daft in the face of something much bigger than them.",
    layout: "cascade",
    items: [
      { title: "The Coming Plague and What Not to Do Next Time", medium: "Graphic novel · in progress · c. 60 pages · pencil roughs shown", year: "2026–",
        img: "images/comics/plague-rough-02.jpg", featured: true,
        pages: ["02","04","06","08","10"].map(function (n) { return "images/comics/plague-rough-" + n + ".jpg"; }),
        note: "Society as the protagonist, set mostly in Berlin, Dublin and Asia: a critique of how decisions were made in the last pandemic, and a sketch of what not to repeat." },
      { title: "Carmin", medium: "Comic pages · in progress · 6 pages shown", year: "",
        img: "images/comics/carmin-01.jpg",
        pages: ["01","02","03","05","06","07"].map(function (n) { return "images/comics/carmin-" + n + ".jpg"; }),
        note: "Pencil, red line and ink wash. Speech bubbles are still empty: these are pages in progress." },
      { title: "Astro Cat", medium: "Short comic · finished · 11 pages", year: "",
        img: "images/comics/astro-cat-01.jpg", featured: true,
        pages: ["01","02","03","04","05","06","07","08","09","10","11"].map(function (n) { return "images/comics/astro-cat-" + n + ".jpg"; }),
        warn: "Adult themes",
        note: "Cats are aliens. This is the proof. Blue-pencil roughs, ink and watercolour wash on paper." },
      { title: "Corona Party", medium: "Comic · unfinished", year: "",
        img: "images/comics/corona-party-01.jpg",
        note: "Set the day after Corona." }
    ]
  },

  maps: {
    title: "Maps", hero: 2,
    method: "Old maps, new data. The land is drawn the old way; the depths are modern, taken from the INFOMAR seabed survey and research vessel soundings. And yes, look south of Lambay Island: here be kangaroos.",
    sale: { title: "The Chart Room", text: "Admiralty-style engraved charts of Irish waters, built from modern seabed and wreck data and finished the old way. Every chart is an A2 print, 420 \u00d7 594 mm, unframed. Pick one below to see the whole chart, then buy it.", price: "\u20ac55", unit: "each, A2 print", fine: "Secure payment by Stripe. Delivery in Ireland only." },
    intro: "The Chart Room: Admiralty-style engraved charts of Irish waters, built from modern seabed and wreck data and finished the old way. Sold as A2 prints.",
    layout: "charts",
    items: [
      { title: "The Skerries Islands, Balbriggan to Loughshinny", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/skerries-islands.jpg", wide: true, price: "\u20ac55", buy: "https://buy.stripe.com/14A6oHaeK2J7bvJ1py6Na00", featured: true,
        note: "A chart of every wreck recorded off the Skerries coast, from 1534 to the present day, with a register down both margins." },
      { title: "The Skerries Islands, Bettystown to Lambay", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/skerries-to-lambay.jpg", price: "\u20ac55", buy: "https://buy.stripe.com/dRmbJ13Qm2J7czN8S06Na01",
        note: "Sheet the first. Wrecks to 1903 over the land after Lewis's county map of 1846, with a list of cargoes worth the noting." },
      { title: "The Bay of Dublin, 1803", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/dublin-bay.jpg", price: "\u20ac55", buy: "https://buy.stripe.com/28E4gzdqW2J7czNeck6Na02", featured: true,
        note: "The bay as it lay in 1803, before the Bull Wall was built and the island rose, after Captain Bligh's survey." },
      { title: "The Boyne & Dundalk Bay", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/boyne-dundalk-bay.jpg", price: "\u20ac55", buy: "https://buy.stripe.com/eVqcN52Mi0AZczNd8g6Na03",
        note: "Wrecks to 1903 from Gormanston to Carlingford, with the ancient ruins of the Boyne and the Faerie places the people warn you about." },
      { title: "The Spanish Armada off Sligo, 1588", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/sligo-armada-1588.jpg", price: "\u20ac55", buy: "https://buy.stripe.com/14A28raeK5VjdDR4BK6Na04",
        note: "Where the Armada came ashore at Streedagh, and the flight of Captain Francisco de Cuéllar." },
      { title: "Sunken Metal Ships of the South Coast", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/south-coast-metal-ships.jpg", wide: true, price: "\u20ac55", buy: "https://buy.stripe.com/bJe14n3Qm0AZ1V9c4c6Na05",
        note: "Every ship lost with copper, tin, zinc, lead or steel aboard between Arklow and the Blaskets, to 1945." },
      { title: "The Wrecks of Ireland", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/wrecks-of-ireland.jpg", price: "\u20ac55", buy: "https://buy.stripe.com/14A8wP0Eaabz0R59W46Na06", featured: true,
        note: "157 ships grouped by the metal in their holds and ordered from the shallowest to the deepest." }
    ]
  },

  drawing: {
    title: "Drawing",
    intro: "Daily practice in ink and marker. Life drawing, sketchbooks, and the odd challenge month.",
    layout: "grid",
    filters: true,
    items: [
      { title: "Volcano coast", tags: ["Ink"], medium: "Pencil, ink and watercolour", year: "Comic page", img: "images/drawing/volcano-coast.jpg", featured: true },
      { title: "Night forest encounter", tags: ["Ink"], medium: "Ink wash and red pencil", year: "", img: "images/drawing/night-forest.jpg" },
      { title: "Monday 9am, 3rd Millennium", tags: ["Ink"], medium: "Ink wash and red pencil", year: "", img: "images/drawing/monday-9am.jpg" },
      { title: "Moon fairy", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_033.jpg", featured: true },
      { title: "Wolf in the pines", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_034.jpg" },
      { title: "Summoning circle", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_035.jpg", featured: true },
      { title: "Tentacled chef", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_038.jpg" },
      { title: "Man and the moon", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_041.jpg" },
      { title: "Message in a bottle", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_042.jpg" },
      { title: "Red devil with a trident", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_049.jpg" },
      { title: "Forest bird", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_050.jpg" },
      { title: "Campfire", tags: ["Ink"], medium: "Ink and watercolour", year: "Inktober 2024", img: WP + "2019/04/img_051.jpg" },
      { title: "Seated pose", tags: ["Life drawing"], medium: "Conté and charcoal on kraft paper", year: "Berlin, 2019", img: WP + "2019/04/life_drawing_img_001.jpg" },
      { title: "Reclining pose", tags: ["Life drawing"], medium: "Conté and charcoal on kraft paper", year: "Berlin, 2019", img: WP + "2019/04/life_drawing_06_2019_001.jpg" },
      { title: "Standing pose with a staff", tags: ["Life drawing"], medium: "Conté and charcoal on kraft paper", year: "Berlin, 2019", img: WP + "2019/04/life_drawing_04_2019_002.jpg", featured: true },
      { title: "Standing study", tags: ["Life drawing"], medium: "Conté and charcoal on kraft paper", year: "Berlin, 2019", img: WP + "2019/04/life_drawing_02_2019_007.jpg" },
      { title: "Long pose", tags: ["Life drawing"], medium: "Conté and charcoal on kraft paper", year: "Berlin, 2019", img: WP + "2019/04/life_drawing_02_2019_006.jpg" },
      { title: "Quick ink pose", tags: ["Life drawing"], medium: "Conté and charcoal on kraft paper", year: "Berlin, 2019", img: WP + "2019/04/life_drawing_02_2019_004.jpg" },
      { title: "Sketchbook 2016, page 1", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170109_001.jpg" },
      { title: "Sketchbook 2016, page 2", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170109_002.jpg" },
      { title: "Sketchbook 2016, page 3", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170109_004.jpg" },
      { title: "Sketchbook 2016, page 4", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170109_005.jpg" },
      { title: "Sketchbook 2016, page 5", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170109_006.jpg" },
      { title: "Sketchbook 2016, page 6", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170109_007.jpg" },
      { title: "Sketchbook 2016, page 7", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170118_003.jpg" },
      { title: "Sketchbook 2016, page 8", tags: ["Sketchbook"], medium: "Pencil and wash", year: "2016\u201317", img: WP + "2017/01/sketch_book_2016_20170118_008.jpg" }
    ]
  },

  /* Rough-to-ink slider on the Comics page. Drop two images of the SAME page in images/comics/
     (rough.jpg = blue pencil, ink.jpg = finished) and it comes alive. Until then it shows a demo. */
  compare: {
    title: "From rough to finished",
    note: "Drag the slider. A character test: a loose rough first, then the finished painting over the top.",
    beforeLabel: "Rough", afterLabel: "Finished",
    before: WP + "2019/08/panda_002_rough.jpg",
    after: WP + "2019/08/panda_002.jpg"
  },

  timeline: [
    { y: "1991\u201392", t: "Foundation course in architecture, Col\u00e1iste Dhulaigh, Inchicore." },
    { y: "1992\u201397", t: "Animation foundation and diploma (layout), Ballyfermot Senior College, Dublin." },
    { y: "Studio years", t: "Layout, animation, concept art and storyboards for studios in Ireland, Germany, Italy and Singapore." },
    { y: "2012\u201315", t: "3ds Max, Maya (Autodesk certified), After Effects and Illustrator courses in Berlin." },
    { y: "2024", t: "Inktober: a month of daily inking." },
    { y: "2026", t: "Home to Skerries. Drawing the plague graphic novel and launching The Chart Room." }
  ],

  /* Animation: videos are YouTube IDs (the bit after /embed/ or ?v=).
     Titles were matched to the old WordPress page in order. CHECK them. */
  layouts: {
    layout: "grid",
    items: [
      { title: "Snowbound town square", medium: "Layout, pencil", year: "", img: "images/animation/snowbound-square-layout.jpg", featured: true },
      { title: "Cave workshop interior", medium: "Background layout, pencil", year: "", img: "images/animation/cave-workshop-bg.jpg" },
      { title: "Studio sofa under lights", medium: "Layout · MoorHuhn TV spot \u00a9 Phenomedia AG", year: "", img: "images/animation/moorhuhn-studio-layout.jpg" },
      { title: "Moorhuhn news room", medium: "Colour · MoorHuhn TV spot \u00a9 Phenomedia AG", year: "", img: "images/animation/moorhuhn-newsroom-colour.jpg" },
      { title: "Doktor Moorhuhn set", medium: "Layout · MoorHuhn TV spot \u00a9 Phenomedia AG", year: "", img: "images/animation/moorhuhn-doktor-set-layout.jpg" }
    ]
  },
  videos: [
    { id: "975FvqZ4n4A", title: "Storyboard animatic", note: "Storyboards for Rothkirch Cartoon-Film's Laura's Christmas Star" },
    { id: "sLUEqIalPuM", title: "Laura's Christmas Star: trailer", note: "" },
    { id: "SL66SrSpppA", title: "Professional work", note: "" },
    { id: "h-BEZB_esq8", title: "Final college film, part 1", note: "Ballyfermot College" },
    { id: "YLSd6QV3uw0", title: "Final college film, part 2", note: "Ballyfermot College" },
    { id: "vCv3KeiLk8Y", title: "Nervous Rex", note: "" },
    { id: "QvMgIf7iq60", title: "More Nervous Rex", note: "" },
    { id: "1NzkWdv5ytI", title: "The Moorhuhn", note: "" },
    { id: "hfL92h4GOk0", title: "Castle of Monkeys", note: "" },
    { id: "ctyhRaWZQyQ", title: "Rough animation", note: "Just for the joy of it" }
  ],

  credits: [
    { y: "Features and series", t: "Layout artist, animator and concept artist on Momo (feature and series), Simsala Grimm, Zigby and His Forest Friends, Nick and Perry, Master Raindrop, Bob's Beach, Reenada and The Moorhuhn." },
    { y: "Storyboards", t: "Storyboards for Rothkirch Cartoon-Film's Laura's Christmas Star (Lauras Weihnachtsstern)." },
    { y: "Games", t: "Concept artist and game designer on the project Ajabu." },
    { y: "Studios", t: "Hahn Film, Cologne Cartoon, Trickompany Filmproduktion, Ellipse, Laterna Magica (Italy), B.I.G. (Singapore), and others across Ireland and Germany." },
    { y: "Lead work", t: "Has led a small team of prop designers." }
  ]
};
