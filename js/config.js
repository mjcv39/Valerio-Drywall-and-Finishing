/* ==========================================================================
   EDIT ME — business details, services, projects and testimonials.
   Everything marked PLACEHOLDER should be replaced with real information.
   Every text field is { en: "...", es: "..." }.
   ========================================================================== */
window.SITE = {
  name: "Valerio Drywall & Finishing",
  // PLACEHOLDER contact info — replace with the real details
  phone: "(000) 000-0000",
  phoneRaw: "+10000000000",
  email: "hello@example.com",
  address: "",                      // optional street address (for Google / local SEO)
  city: "[Your City]", state: "[ST]",
  url: "",                          // final website address, e.g. https://valeriodrywall.com
  area: {
    en: "[Your City] and surrounding communities",
    es: "[Su ciudad] y comunidades cercanas"
  },
  communities: ["[Town / City 1]", "[Town / City 2]", "[Town / City 3]", "[Town / City 4]"],
  hours: [
    { en: "Monday – Friday: 7:00 am – 5:00 pm", es: "Lunes a viernes: 7:00 am – 5:00 pm" },
    { en: "Saturday: by appointment",            es: "Sábado: con cita previa" },
    { en: "Sunday: closed",                      es: "Domingo: cerrado" }
  ],                                // PLACEHOLDER hours
  social: { facebook: "", instagram: "", youtube: "", google: "", yelp: "" }, // leave "" to hide
  reviewLinks: [],                  // e.g. [{ label: "Google Reviews", url: "https://..." }]

  // Contact form: paste a Formspree / Getform / Basin endpoint (https://formspree.io/f/xxxx)
  // to receive submissions (with photos) by email. Left empty, the form opens the
  // visitor's email app with the details filled in.
  formEndpoint: ""
};

/* ---- Services (add, remove or reword freely). `photo` is optional. ---- */
window.SERVICES = [
  { id: "construction", icon: "🏗️", photo: "images/placeholders/svc-construction.svg",
    name: { en: "Construction & General Contracting", es: "Construcción y contratista general" },
    desc: { en: "Additions, framing and building projects, planned and managed from start to finish.",
            es: "Ampliaciones, estructuras y proyectos de construcción, planeados y supervisados de principio a fin." } },
  { id: "remodeling", icon: "🛠️", photo: "images/placeholders/svc-remodel.svg",
    name: { en: "Home Remodeling & Renovations", es: "Remodelación y renovaciones" },
    desc: { en: "Kitchens, bathrooms, basements and whole-room makeovers that fit your home and budget.",
            es: "Cocinas, baños, sótanos y remodelaciones de cuartos completos que se ajustan a su casa y presupuesto." } },
  { id: "carpentry", icon: "🪚", photo: "images/placeholders/svc-carpentry.svg",
    name: { en: "Carpentry & Woodworking", es: "Carpintería y trabajos en madera" },
    desc: { en: "Custom shelves, built-ins, decks and repairs made with care.",
            es: "Repisas a la medida, muebles empotrados, terrazas y reparaciones hechas con cuidado." } },
  { id: "plumbing", icon: "🚰", photo: "images/placeholders/svc-plumbing.svg",
    name: { en: "Plumbing Repairs & Installations", es: "Reparaciones e instalaciones de plomería" },
    desc: { en: "Leaky faucets, fixtures, drains and other plumbing jobs within the scope of work offered.",
            es: "Llaves que gotean, accesorios, drenajes y otros trabajos de plomería dentro del alcance ofrecido." } },
  { id: "electrical", icon: "💡", photo: "images/placeholders/svc-electrical.svg",
    name: { en: "Electrical Repairs & Installations", es: "Reparaciones e instalaciones eléctricas" },
    desc: { en: "Light fixtures, switches, outlets and fans within the scope of work offered.",
            es: "Lámparas, interruptores, enchufes y ventiladores dentro del alcance ofrecido." } },
  { id: "drywall", icon: "🧱", photo: "images/placeholders/svc-drywall.svg",
    name: { en: "Drywall, Patching & Repairs", es: "Tablaroca, parches y reparaciones" },
    desc: { en: "Hanging, taping, texture matching and patching holes or water damage so walls look like new.",
            es: "Colocación, cinta y masilla, texturas y parches de agujeros o daños por agua para que sus paredes se vean como nuevas." } },
  { id: "painting", icon: "🎨", photo: "images/placeholders/svc-painting.svg",
    name: { en: "Painting & Finishing", es: "Pintura y acabados" },
    desc: { en: "Clean, careful interior and exterior painting and finishing touches.",
            es: "Pintura interior y exterior limpia y cuidadosa, con acabados bien rematados." } },
  { id: "flooring", icon: "🪵", photo: "images/placeholders/svc-flooring.svg",
    name: { en: "Flooring Installation & Repairs", es: "Instalación y reparación de pisos" },
    desc: { en: "Laminate, vinyl plank, tile and wood floors installed or repaired.",
            es: "Pisos laminados, de vinil, de azulejo y de madera, instalados o reparados." } },
  { id: "doors", icon: "🚪", photo: "images/placeholders/svc-doors.svg",
    name: { en: "Doors, Windows & Trim", es: "Puertas, ventanas y molduras" },
    desc: { en: "Door and window installation, baseboards, crown molding and casing.",
            es: "Instalación de puertas y ventanas, zoclos, molduras y marcos." } },
  { id: "repairs", icon: "🔧", photo: "images/placeholders/svc-repairs.svg",
    name: { en: "General Home Repairs", es: "Reparaciones generales del hogar" },
    desc: { en: "The small and medium fixes around the house that keep piling up.",
            es: "Las reparaciones pequeñas y medianas de la casa que se van acumulando." } },
  { id: "handyman", icon: "🧰", photo: "images/placeholders/svc-handyman.svg",
    name: { en: "Maintenance & Handyman Services", es: "Mantenimiento y servicios de handyman" },
    desc: { en: "Honey-do lists, seasonal upkeep and odd jobs — one visit, many tasks.",
            es: "Listas de pendientes, mantenimiento de temporada y trabajos varios: una visita, muchas tareas." } },
  { id: "custom", icon: "✨", photo: "images/placeholders/svc-custom.svg",
    name: { en: "Other Custom Projects", es: "Otros proyectos a la medida" },
    desc: { en: "Have something different in mind? Tell us about it and we'll let you know honestly if we can help.",
            es: "¿Tiene algo diferente en mente? Cuéntenos y le diremos con honestidad si podemos ayudarle." } }
];

/* ---- Projects. category must match a key in js/i18n.js (cat.*).
        photo / before / after = path to an image, e.g. "images/projects/kitchen.jpg".
        Leave "" to show a placeholder. Add new projects at the TOP. ---- */
window.PROJECTS = [
  { id: "p1", category: "drywall", photo: "images/placeholders/drywall.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Living room wall repair", es: "Proyecto de ejemplo: reparación de pared de sala" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Drywall repair", es: "Reparación de tablaroca" },
    work:  { en: "Patching, texture, paint", es: "Parches, textura, pintura" },
    location: "[City]" },
  { id: "p2", category: "remodeling", photo: "images/placeholders/remodel.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Bathroom remodel", es: "Proyecto de ejemplo: remodelación de baño" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Remodel", es: "Remodelación" },
    work:  { en: "Tile, fixtures, paint", es: "Azulejo, accesorios, pintura" },
    location: "[City]" },
  { id: "p3", category: "carpentry", photo: "images/placeholders/carpentry.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Custom shelving", es: "Proyecto de ejemplo: repisas a la medida" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Carpentry", es: "Carpintería" },
    work:  { en: "Built-in shelves", es: "Repisas empotradas" },
    location: "[City]" },
  { id: "p4", category: "interior", photo: "", before: "images/placeholders/before.svg", after: "images/placeholders/after.svg", sample: true,
    title: { en: "Sample project: Before & after", es: "Proyecto de ejemplo: antes y después" },
    desc:  { en: "Drag the slider to compare. Replace with your own before/after photos.", es: "Mueva el control para comparar. Reemplace con sus propias fotos de antes y después." },
    type:  { en: "Interior", es: "Interior" },
    work:  { en: "Drywall and paint", es: "Tablaroca y pintura" },
    location: "[City]" },
  { id: "p5", category: "exterior", photo: "images/placeholders/exterior.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Exterior trim & paint", es: "Proyecto de ejemplo: molduras y pintura exterior" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Exterior", es: "Exterior" },
    work:  { en: "Trim, paint", es: "Molduras, pintura" },
    location: "[City]" },
  { id: "p6", category: "repairs", photo: "images/placeholders/repairs.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Door & trim repair", es: "Proyecto de ejemplo: reparación de puerta y molduras" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Repairs", es: "Reparaciones" },
    work:  { en: "Door, trim", es: "Puerta, molduras" },
    location: "[City]" },
  { id: "p7", category: "remodeling", photo: "images/placeholders/svc-remodel.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Kitchen update", es: "Proyecto de ejemplo: actualización de cocina" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Remodel", es: "Remodelación" },
    work:  { en: "Cabinets, counters, paint", es: "Gabinetes, cubiertas, pintura" },
    location: "[City]" },
  { id: "p8", category: "plumbing", photo: "images/placeholders/svc-plumbing.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Plumbing repair", es: "Proyecto de ejemplo: reparación de plomería" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Plumbing", es: "Plomería" },
    work:  { en: "Pipes, fixtures", es: "Tuberías, accesorios" },
    location: "[City]" },
  { id: "p9", category: "electrical", photo: "images/placeholders/svc-electrical.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Light & outlet upgrade", es: "Proyecto de ejemplo: cambio de lámparas y enchufes" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Electrical", es: "Electricidad" },
    work:  { en: "Fixtures, outlets", es: "Lámparas, enchufes" },
    location: "[City]" },
  { id: "p10", category: "interior", photo: "images/placeholders/svc-flooring.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: New plank flooring", es: "Proyecto de ejemplo: piso nuevo de tablones" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Interior", es: "Interior" },
    work:  { en: "Flooring install", es: "Instalación de piso" },
    location: "[City]" },
  { id: "p11", category: "interior", photo: "images/placeholders/svc-painting.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Interior painting", es: "Proyecto de ejemplo: pintura interior" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Interior", es: "Interior" },
    work:  { en: "Prep and paint", es: "Preparación y pintura" },
    location: "[City]" },
  { id: "p12", category: "custom", photo: "images/placeholders/deck.svg", before: "", after: "", sample: true,
    title: { en: "Sample project: Backyard deck", es: "Proyecto de ejemplo: terraza en el patio" },
    desc:  { en: "Replace with a short description of the job.", es: "Reemplace con una breve descripción del trabajo." },
    type:  { en: "Custom", es: "A la medida" },
    work:  { en: "Deck and railing", es: "Terraza y barandal" },
    location: "[City]" }
];

/* ---- Testimonials: PLACEHOLDERS ONLY. Replace with real quotes (with the
        customer's permission) and set placeholder:false. ---- */
window.TESTIMONIALS = [
  { placeholder: true, name: "[Customer name or initials]", project: { en: "[Project type]", es: "[Tipo de proyecto]" },
    quote: { en: "Placeholder — replace with a real customer review once you have one.",
             es: "Marcador de posición: reemplace con la reseña real de un cliente cuando la tenga." } },
  { placeholder: true, name: "[Customer name or initials]", project: { en: "[Project type]", es: "[Tipo de proyecto]" },
    quote: { en: "Placeholder — replace with a real customer review once you have one.",
             es: "Marcador de posición: reemplace con la reseña real de un cliente cuando la tenga." } },
  { placeholder: true, name: "[Customer name or initials]", project: { en: "[Project type]", es: "[Tipo de proyecto]" },
    quote: { en: "Placeholder — replace with a real customer review once you have one.",
             es: "Marcador de posición: reemplace con la reseña real de un cliente cuando la tenga." } }
];
