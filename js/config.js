/* ==========================================================================
   EDIT ME — business details, services, projects and testimonials.
   Everything marked PLACEHOLDER should be replaced with real information.
   Every text field is { en: "...", es: "..." }.
   ========================================================================== */
window.SITE = {
  name: "Valerio Drywall & Finishing",
  // Contact info (email confirmed)
  phone: "(919) 706-3071",
  phoneRaw: "+19197063071",
  email: "contact@valeriobuilds.com",
  address: "",                      // optional street address (for Google / local SEO)
  city: "Raleigh", state: "NC",
  url: "",                          // final website address, e.g. https://valeriodrywall.com
  area: {
    en: "Raleigh, NC and surrounding areas",
    es: "Raleigh, NC y áreas cercanas"
  },
  communities: ["Raleigh", "Durham", "Cary", "Garner", "Wake Forest", "Apex", "Morrisville", "Holly Springs", "Fuquay-Varina", "Knightdale", "Wendell", "Zebulon", "Clayton", "Chapel Hill"],
  hours: [],                        // no set hours (leave empty to hide the hours block)
  social: { facebook: "", instagram: "", youtube: "", google: "", yelp: "" }, // leave "" to hide
  reviewLinks: [],                  // e.g. [{ label: "Google Reviews", url: "https://..." }]

  // Contact form: paste a Formspree / Getform / Basin endpoint (https://formspree.io/f/xxxx)
  // to receive submissions (with photos) by email. Left empty, the form opens the
  // visitor's email app with the details filled in.
  formEndpoint: "https://formspree.io/f/mnpdevzo"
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
  { id: "tile", icon: "🔲", photo: "images/placeholders/svc-tile.svg",
    name: { en: "Tile Installation & Repairs", es: "Instalación y reparación de azulejo" },
    desc: { en: "Floors, walls, backsplashes and showers, installed or repaired with clean, even lines.",
            es: "Pisos, paredes, salpicaderos y regaderas, instalados o reparados con líneas limpias y parejas." } },
  { id: "decks", icon: "🏡", photo: "images/placeholders/deck.svg",
    name: { en: "Decks & Fences", es: "Terrazas y cercas" },
    desc: { en: "New decks and fences, plus repairs and refreshes for the ones you already have.",
            es: "Terrazas y cercas nuevas, además de reparaciones y renovación de las que ya tiene." } },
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
  { id: "p1", category: "remodeling", photo: "images/projects/powder-room.jpg", before: "", after: "",
    title: { en: "Powder room", es: "Baño de visitas" },
    desc:  { en: "Paneled walls, light fixture and vanity.", es: "Paredes con paneles, lámpara y mueble de baño." },
    type:  { en: "Remodeling", es: "Remodelación" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p5", category: "tile", photo: "images/projects/tiled-shower.jpg", before: "", after: "",
    title: { en: "Tiled shower", es: "Regadera de azulejo" },
    desc:  { en: "Large-format marble-look tile with a matte black fixture set.", es: "Azulejo de gran formato tipo mármol con accesorios en negro mate." },
    type:  { en: "Tile", es: "Azulejo" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p2", category: "interior", photo: "images/projects/laundry-room.jpg", before: "", after: "",
    title: { en: "Laundry room", es: "Cuarto de lavandería" },
    desc:  { en: "Cabinets, counter, sink and tile floor.", es: "Gabinetes, cubierta, fregadero y piso de azulejo." },
    type:  { en: "Interior", es: "Interior" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p6", category: "decks", photo: "images/projects/deck-railing.jpg", before: "", after: "",
    title: { en: "Deck with railing", es: "Terraza con barandal" },
    desc:  { en: "New wood deck with a railing, framed and decked.", es: "Terraza nueva de madera con barandal." },
    type:  { en: "Decks", es: "Terrazas" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p3", category: "remodeling", photo: "images/projects/built-in-cabinets.jpg", before: "", after: "",
    title: { en: "Built-in cabinetry", es: "Gabinetes empotrados" },
    desc:  { en: "Glass-door cabinets with a counter and wood shelf.", es: "Gabinetes con puertas de vidrio, cubierta y repisa de madera." },
    type:  { en: "Remodeling", es: "Remodelación" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p9", category: "decks", photo: "images/projects/wood-steps.jpg", before: "", after: "",
    title: { en: "Wood entry steps", es: "Escalones de madera" },
    desc:  { en: "Wood steps with railings at a back door.", es: "Escalones de madera con barandales en una puerta trasera." },
    type:  { en: "Decks & stairs", es: "Terrazas y escaleras" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p4", category: "remodeling", photo: "images/projects/kitchen-cabinets.jpg", before: "", after: "",
    title: { en: "Kitchen cabinets & backsplash", es: "Gabinetes y salpicadero de cocina" },
    desc:  { en: "Shaker cabinets with a herringbone tile backsplash.", es: "Gabinetes estilo shaker con salpicadero de azulejo en espiga." },
    type:  { en: "Remodeling", es: "Remodelación" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p7", category: "painting", photo: "images/projects/cabinets-in-progress.jpg", before: "", after: "",
    title: { en: "Kitchen cabinets in progress", es: "Gabinetes de cocina en proceso" },
    desc:  { en: "Cabinets being refinished in charcoal, taped and prepped.", es: "Gabinetes que se renuevan en color carbón, preparados y con cinta." },
    type:  { en: "Painting", es: "Pintura" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p8", category: "tile", photo: "images/projects/tub-tile.jpg", before: "", after: "",
    title: { en: "Tub surround tile", es: "Azulejo alrededor de la tina" },
    desc:  { en: "Textured white tile being set with spacers for even lines.", es: "Azulejo blanco con textura, colocado con separadores para líneas parejas." },
    type:  { en: "Tile", es: "Azulejo" },
    work:  { en: "", es: "" },
    location: "" },
  { id: "p10", category: "remodeling", photo: "images/projects/shower-install.jpg", before: "", after: "",
    title: { en: "Shower unit install", es: "Instalación de regadera" },
    desc:  { en: "New shower surround set in place with fresh plumbing, ready for finishing.", es: "Regadera nueva instalada con plomería nueva, lista para el acabado." },
    type:  { en: "Remodeling", es: "Remodelación" },
    work:  { en: "", es: "" },
    location: "" }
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
