/* ============================================================
   THE ONLY FILE YOU NORMALLY EDIT.
   - Add an image to the matching images/ folder.
   - Add (or edit) an entry below. Save. Commit. Done.
   If an image file isn't there yet, the site shows a neat
   placeholder with the title, so nothing looks broken.
   ============================================================ */

window.SITE = {
  name: "Niall O'Hara",
  email: "niallohara82@gmail.com",
  version: "0.2",
  instagram: "https://www.instagram.com/fstoptours/",
  imdb: "https://www.imdb.com/name/nm2840689",
  linkedin: "https://www.linkedin.com/in/niallx",
  chartRoom: "https://chart-room-ireland.netlify.app",
  cv: "" // Leave "" to use the built-in printable CV (cv.html). Or set e.g. "assets/Niall_OHara_CV.pdf" to link your own PDF.
};

window.WORKS = {

  comics: {
    title: "Comics",
    intro: "Drawn in A3 hardback sketchbooks: blue-pencil roughs, then brush and dip-pen inks. Mostly stories about people being daft in the face of something much bigger than them.",
    layout: "cascade",
    items: [
      { title: "The Coming Plague and What Not to Do Next Time", medium: "Graphic novel · in progress · c. 60 pages", year: "2026–",
        img: "images/comics/plague-cover.jpg", featured: true,
        note: "Society as the protagonist, set mostly in Berlin, Dublin and Asia: a critique of how decisions were made in the last pandemic, and a sketch of what not to repeat." },
      { title: "Astro Cat", medium: "Short comic · finished", year: "",
        img: "images/comics/astro-cat-01.jpg", featured: true,
        note: "Cats are aliens. This is the proof." },
      { title: "Corona Party", medium: "Comic · unfinished", year: "",
        img: "images/comics/corona-party-01.jpg",
        note: "Set the day after Corona." }
    ]
  },

  maps: {
    title: "Maps",
    intro: "The Chart Room: Admiralty-style engraved charts of Irish waters, built from modern seabed and wreck data and finished the old way. Sold as A2 prints.",
    layout: "cascade",
    items: [
      { title: "Wrecks of Ireland", medium: "Admiralty-style chart · A2 print", year: "2026",
        img: "images/maps/wrecks-of-ireland.jpg", featured: true,
        note: "Irish waters, the wrecks on the seabed, and the old chart-maker's conventions." }
    ],
    extra: { text: "See the full range and order prints at The Chart Room", href: "chartRoom" }
  },

  drawing: {
    title: "Drawing",
    intro: "Daily practice in ink and marker. Life drawing, sketchbooks, and the odd challenge month.",
    layout: "grid",
    filters: true,
    items: [
      { title: "Inktober 2024", tags: ["Ink"], medium: "Ink", year: "2024",
        img: "images/drawing/inktober-2024-01.jpg", featured: true,
        note: "An online challenge to improve inking and build good drawing habits." },
      { title: "Life drawing", tags: ["Life drawing", "Ink"], medium: "Ink and marker", year: "",
        img: "images/drawing/life-drawing-01.jpg", featured: true,
        note: "One model, many different eyes." },
      { title: "Sketchbook pages", tags: ["Sketchbook"], medium: "Pencil and ink · A3", year: "",
        img: "images/drawing/sketchbook-01.jpg" }
    ]
  },

  /* Rough-to-ink slider on the Comics page. Drop two images of the SAME page in images/comics/
     (rough.jpg = blue pencil, ink.jpg = finished) and it comes alive. Until then it shows a demo. */
  compare: {
    title: "From rough to ink",
    note: "Drag the slider. Every page starts as a loose blue-pencil rough, then gets inked with brush and dip pen.",
    before: "images/comics/rough.jpg",
    after: "images/comics/ink.jpg"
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
