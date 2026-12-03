/* Multi-business layer: loads a business profile, applies its branding,
   and provides the setup wizard (#/start) and the settings tab (#/admin/negocio).
   Loaded after pipeline.js. */

/* ---------- wizard / settings texts ---------- */
Object.assign(I18N.es, {
  tabBiz:"Negocio", start:"Crea tu página y tu panel", startSub:"Llena el perfil de tu negocio y recibe solicitudes por WhatsApp, envía propuestas en PDF y organiza tus trabajos desde el teléfono.",
  sec_biz:"Tu negocio", fName:"Nombre del negocio", fShort:"Nombre corto (para mensajes)", fShortHint:"Como te llaman tus clientes. Ej. Emerson",
  fPreset:"Tipo de negocio (plantilla)", fCountry:"País", fWa:"WhatsApp del negocio", fWaHint:"Con o sin código de país", fSlug:"Dirección de tu página", fSlugHint:"Solo letras, números y guiones.",
  sec_brand:"Marca", fLogo:"Logo (opcional)", fLogoHint:"PNG, JPG o SVG. Si no subes uno, creamos un ícono con tus iniciales.", fLogoRemove:"Quitar logo", fColor1:"Color principal", fColor2:"Color de acento", prevHint:"Vista previa",
  sec_page:"Página pública", fTag:"Lema (debajo del nombre)", fHeroT:"Título principal", fHeroS:"Descripción", fServices:"Servicios (uno por línea)",
  sec_form:"Formulario de cotización", fWhatQ:"Pregunta: ¿qué necesita el cliente?", fOptions:"Opciones (una por línea)", fRegions:"Zonas o departamentos (una por línea, opcional)",
  fRegionLbl:"Nombre de la zona", fPlaceLbl:"Nombre del lugar", fDetailsPh:"Ejemplo para el campo de detalles",
  sec_prop:"Propuestas y trabajos", fBizType:"Tipo de negocio (aparece en el PDF)", fCurrency:"Símbolo de moneda", fTaxName:"Nombre del impuesto", fTaxPct:"Impuesto (%)",
  fWarranty:"Garantía (texto por defecto)", fIncl:"Incluye (por defecto)", fExcl:"No incluye (por defecto)", fNotes:"Notas y condiciones (por defecto)",
  sec_lang:"Idioma", fLangDef:"Idioma inicial de tu página", langAuto:"Según el teléfono del cliente", langEs:"Español", langEn:"English",
  colEs:"Español", colEn:"English",
  create:"Crear mi página", creating:"Creando…", slugTaken:"Esa dirección ya existe. Prueba otra.", needName:"Escribe el nombre del negocio.", needWa:"Escribe un WhatsApp válido.", needSlug:"La dirección debe tener de 3 a 40 letras, números o guiones.",
  doneTitle:"¡Listo! Tu página está creada", doneCode:"Tu código de acceso al panel", doneCodeWarn:"Guárdalo ahora: solo se muestra una vez. Si lo pierdes, entra con otro dispositivo y genera uno nuevo.",
  doneLinks:"Tus enlaces", linkPublic:"Página pública (para tus clientes)", linkPanel:"Panel privado (solo tú)", openPanel:"Entrar a mi panel", copy:"Copiar", copied:"Copiado ✓",
  settingsTitle:"Mi negocio", settingsSaved:"Perfil guardado ✓", rotate:"Cambiar código de acceso", rotateDone:"Tu nuevo código (guárdalo ahora):", confirmRotate:"¿Generar un nuevo código? El anterior dejará de funcionar.",
  yourLinks:"Tus enlaces", notFoundBiz:"No encontramos este negocio.", makeYours:"¿Quieres tu propia página y panel?",
  presetOther:"Otro negocio de servicios",
  ph1:"Tu negocio", ph2:"Tu página", ph3:"Lanzar", phaseOf:"Fase {a} de 3", stepOf:"Paso {a} de {b}",
  st_basics:"Datos básicos", st_look:"Tu marca", st_page:"Tu página pública", st_form:"Formulario de cotización", st_review:"Revisar y crear",
  stSub_basics:"Lo esencial para empezar. Todo se puede cambiar después.", stSub_look:"Logo y colores. Verás cómo queda al instante.", stSub_page:"Lo que verán tus clientes al abrir tu enlace.",
  stSub_form:"Las preguntas que responde un cliente antes de escribirte por WhatsApp.", stSub_review:"Elige la dirección de tu página y crea todo.",
  next:"Siguiente", back:"Atrás", fMain:"Idioma principal de tus clientes", fMainHint:"Escribes en este idioma; la otra versión se prepara con la plantilla.",
  areasOpt:"Zonas o departamentos (opcional)", areasHint:"Si agregas una lista, el cliente la elige. Si la dejas vacía, escribe su zona libremente.",
  revName:"Negocio", revWa:"WhatsApp", revServices:"Servicios", revOptions:"Opciones del formulario", editLater:"Después podrás cambiar todo (incluidos textos en ambos idiomas) en la pestaña Negocio."
});
Object.assign(I18N.en, {
  tabBiz:"Business", start:"Create your page and panel", startSub:"Fill in your business profile to get WhatsApp requests, send PDF proposals and organize your jobs from your phone.",
  sec_biz:"Your business", fName:"Business name", fShort:"Short name (for messages)", fShortHint:"What your clients call you. e.g. Emerson",
  fPreset:"Type of business (template)", fCountry:"Country", fWa:"Business WhatsApp", fWaHint:"With or without country code", fSlug:"Your page address", fSlugHint:"Letters, numbers and hyphens only.",
  sec_brand:"Brand", fLogo:"Logo (optional)", fLogoHint:"PNG, JPG or SVG. If you skip it, we make an icon from your initials.", fLogoRemove:"Remove logo", fColor1:"Main color", fColor2:"Accent color", prevHint:"Preview",
  sec_page:"Public page", fTag:"Tagline (under the name)", fHeroT:"Main headline", fHeroS:"Description", fServices:"Services (one per line)",
  sec_form:"Quote form", fWhatQ:"Question: what does the client need?", fOptions:"Options (one per line)", fRegions:"Areas or regions (one per line, optional)",
  fRegionLbl:"Area label", fPlaceLbl:"Place label", fDetailsPh:"Example for the details field",
  sec_prop:"Proposals and jobs", fBizType:"Type of business (shown on the PDF)", fCurrency:"Currency symbol", fTaxName:"Tax name", fTaxPct:"Tax (%)",
  fWarranty:"Warranty (default text)", fIncl:"Includes (default)", fExcl:"Not included (default)", fNotes:"Notes & conditions (default)",
  sec_lang:"Language", fLangDef:"Starting language of your page", langAuto:"Follow the client's phone", langEs:"Español", langEn:"English",
  colEs:"Español", colEn:"English",
  create:"Create my page", creating:"Creating…", slugTaken:"That address is taken. Try another.", needName:"Enter the business name.", needWa:"Enter a valid WhatsApp number.", needSlug:"The address needs 3 to 40 letters, numbers or hyphens.",
  doneTitle:"Done! Your page is live", doneCode:"Your panel access code", doneCodeWarn:"Save it now: it is only shown once. If you lose it, sign in on another device and generate a new one.",
  doneLinks:"Your links", linkPublic:"Public page (for your clients)", linkPanel:"Private panel (just you)", openPanel:"Open my panel", copy:"Copy", copied:"Copied ✓",
  settingsTitle:"My business", settingsSaved:"Profile saved ✓", rotate:"Change access code", rotateDone:"Your new code (save it now):", confirmRotate:"Generate a new code? The old one will stop working.",
  yourLinks:"Your links", notFoundBiz:"We couldn't find this business.", makeYours:"Want your own page and panel?",
  presetOther:"Other service business",
  ph1:"Your business", ph2:"Your page", ph3:"Launch", phaseOf:"Phase {a} of 3", stepOf:"Step {a} of {b}",
  st_basics:"The basics", st_look:"Your brand", st_page:"Your public page", st_form:"Quote form", st_review:"Review & create",
  stSub_basics:"Just the essentials to start. You can change everything later.", stSub_look:"Logo and colors. You'll see the result right away.", stSub_page:"What clients see when they open your link.",
  stSub_form:"The questions a client answers before messaging you on WhatsApp.", stSub_review:"Pick your page address and create everything.",
  next:"Next", back:"Back", fMain:"Main language of your clients", fMainHint:"You write in this language; the other version is prepared from the template.",
  areasOpt:"Areas or regions (optional)", areasHint:"If you add a list, the client picks from it. If empty, they type their area.",
  revName:"Business", revWa:"WhatsApp", revServices:"Services", revOptions:"Form options", editLater:"You can change everything later (including texts in both languages) in the Business tab."
});
const BASE_I18N = JSON.parse(JSON.stringify(I18N));

/* ---------- presets (starting points; everything stays editable) ---------- */
const GENERIC_DEFS = {
  es:{defWarranty:"Garantía sobre el trabajo realizado.", defIncl:"Mano de obra y materiales listados en esta propuesta.", defExcl:"Trabajos no descritos en esta propuesta.",
      defNotes:"Los precios pueden cambiar si cambia el alcance del trabajo. Lo adicional se cotiza por separado."},
  en:{defWarranty:"Warranty on the work performed.", defIncl:"Labor and materials listed in this proposal.", defExcl:"Work not described in this proposal.",
      defNotes:"Prices may change if the scope of work changes. Anything additional is quoted separately."}
};
const L2 = (es, en) => es.map((x,i)=>({es:x, en:en[i]}));
const PRESETS = {
  home:{ label:{es:"Remodelación y construcción", en:"Remodeling & construction"},
    services:L2(["Cocinas","Baños","Pisos y cerámica","Techos","Pintura","Acabados"],["Kitchens","Bathrooms","Floors & tile","Roofing","Painting","Finishes"]),
    options:L2(["Cocina","Baño","Pisos / cerámica","Techo","Pintura","Paredes / muros","Ampliación","Otro"],["Kitchen","Bathroom","Floors / tile","Roof","Painting","Walls","Addition","Other"]),
    t:{es:{tagline:"Remodelación de Casas", heroTitle:"Remodelamos tu casa con calidad y a tiempo.", heroSub:"Cocinas, baños, pisos, techos, pintura y acabados. Trabajo de calidad.", lfWhat:"¿Qué quieres remodelar?", lfDetailsPh:"Ej. Cambiar cerámica del baño, unos 6 m²", mWhat:"Remodelar", titlePh:"Ej. Reparar techo de lámina", bizType:"Remodelación de Casas",
        defWarranty:"3 meses de garantía en mano de obra.", defIncl:"Mano de obra, materiales listados en esta propuesta, limpieza del área al finalizar.", defExcl:"Permisos municipales, trabajos no descritos en esta propuesta, reparaciones ocultas descubiertas durante la obra (se cotizan aparte).", defNotes:"Los precios pueden cambiar si cambia el alcance del trabajo. Materiales adicionales se cotizan por separado. El cliente da acceso al área de trabajo y a agua y electricidad."},
       en:{tagline:"Home Remodeling", heroTitle:"We remodel your home — quality work, on time.", heroSub:"Kitchens, bathrooms, floors, roofs, painting and finishes. Quality work.", lfWhat:"What do you want to remodel?", lfDetailsPh:"e.g. Replace bathroom tile, about 6 m²", mWhat:"Remodel", titlePh:"e.g. Fix sheet-metal roof", bizType:"Home Remodeling",
        defWarranty:"3-month warranty on labor.", defIncl:"Labor, materials listed in this proposal, cleanup of the work area when finished.", defExcl:"Municipal permits, work not described in this proposal, hidden damage found during the work (quoted separately).", defNotes:"Prices may change if the scope of work changes. Additional materials are quoted separately. Client provides access to the work area, water and electricity."}}},
  cleaning:{ label:{es:"Limpieza", en:"Cleaning"},
    services:L2(["Limpieza de casas","Oficinas","Limpieza profunda","Después de obra","Ventanas","Alfombras y muebles"],["Home cleaning","Offices","Deep cleaning","Post-construction","Windows","Carpets & upholstery"]),
    options:L2(["Casa","Oficina","Limpieza profunda","Después de obra","Ventanas","Alfombras / muebles","Otro"],["House","Office","Deep cleaning","Post-construction","Windows","Carpets / upholstery","Other"]),
    t:{es:{tagline:"Servicios de limpieza", heroTitle:"Tu espacio limpio, sin que te preocupes.", heroSub:"Limpieza para casas y oficinas, puntual y con productos de calidad.", lfWhat:"¿Qué quieres limpiar?", lfDetailsPh:"Ej. Apartamento de 2 cuartos, 80 m²", mWhat:"Limpiar", titlePh:"Ej. Limpieza profunda apartamento", bizType:"Servicios de limpieza", ...GENERIC_DEFS.es},
       en:{tagline:"Cleaning services", heroTitle:"A spotless space, zero worry.", heroSub:"Home and office cleaning — on time, with quality products.", lfWhat:"What would you like cleaned?", lfDetailsPh:"e.g. 2-bedroom apartment, 800 sq ft", mWhat:"Clean", titlePh:"e.g. Deep clean apartment", bizType:"Cleaning services", ...GENERIC_DEFS.en}}},
  beauty:{ label:{es:"Belleza y barbería", en:"Beauty & barber"},
    services:L2(["Corte","Color","Peinado","Uñas","Barba","Tratamientos"],["Haircut","Color","Styling","Nails","Beard","Treatments"]),
    options:L2(["Corte","Color","Peinado","Uñas","Barba","Tratamiento","Otro"],["Haircut","Color","Styling","Nails","Beard","Treatment","Other"]),
    t:{es:{tagline:"Belleza y estilo", heroTitle:"Luce increíble, reserva tu cita.", heroSub:"Cortes, color, uñas y más. Escríbenos y agenda tu cita por WhatsApp.", lfWhat:"¿Qué servicio quieres?", lfDetailsPh:"Ej. Corte y color, tengo el cabello largo", mWhat:"Servicio", titlePh:"Ej. Corte y color", bizType:"Belleza y estilo", ...GENERIC_DEFS.es},
       en:{tagline:"Beauty & style", heroTitle:"Look amazing — book your appointment.", heroSub:"Cuts, color, nails and more. Message us to book on WhatsApp.", lfWhat:"Which service do you want?", lfDetailsPh:"e.g. Cut and color, I have long hair", mWhat:"Service", titlePh:"e.g. Cut and color", bizType:"Beauty & style", ...GENERIC_DEFS.en}}},
  auto:{ label:{es:"Taller mecánico", en:"Auto repair"},
    services:L2(["Mantenimiento","Frenos","Motor","Sistema eléctrico","Llantas","Diagnóstico"],["Maintenance","Brakes","Engine","Electrical","Tires","Diagnostics"]),
    options:L2(["Mantenimiento","Frenos","Motor","Eléctrico","Llantas","Diagnóstico","Otro"],["Maintenance","Brakes","Engine","Electrical","Tires","Diagnostics","Other"]),
    t:{es:{tagline:"Taller mecánico", heroTitle:"Tu vehículo en buenas manos.", heroSub:"Mantenimiento, frenos, motor y diagnóstico. Cotiza por WhatsApp.", lfWhat:"¿Qué necesita tu vehículo?", lfDetailsPh:"Ej. Toyota Corolla 2015, hace ruido al frenar", mWhat:"Servicio", titlePh:"Ej. Cambio de frenos Corolla", bizType:"Taller mecánico", ...GENERIC_DEFS.es},
       en:{tagline:"Auto repair shop", heroTitle:"Your vehicle in good hands.", heroSub:"Maintenance, brakes, engine and diagnostics. Get a quote on WhatsApp.", lfWhat:"What does your vehicle need?", lfDetailsPh:"e.g. 2015 Corolla, noise when braking", mWhat:"Service", titlePh:"e.g. Corolla brake job", bizType:"Auto repair shop", ...GENERIC_DEFS.en}}},
  pets:{ label:{es:"Mascotas", en:"Pet services"},
    services:L2(["Paseos","Hospedaje","Entrenamiento","Baño y corte","Guardería","Transporte"],["Walks","Boarding","Training","Grooming","Daycare","Transport"]),
    options:L2(["Paseos","Hospedaje","Entrenamiento","Baño y corte","Guardería","Transporte","Otro"],["Walks","Boarding","Training","Grooming","Daycare","Transport","Other"]),
    t:{es:{tagline:"Cuidado de mascotas", heroTitle:"Cuidamos a tu mascota como si fuera nuestra.", heroSub:"Paseos, hospedaje, entrenamiento y más. Escríbenos por WhatsApp.", lfWhat:"¿Qué servicio necesita tu mascota?", lfDetailsPh:"Ej. Perro mediano, 2 años, 3 días de hospedaje", mWhat:"Servicio", titlePh:"Ej. Hospedaje fin de semana", bizType:"Cuidado de mascotas", ...GENERIC_DEFS.es},
       en:{tagline:"Pet care", heroTitle:"We care for your pet like our own.", heroSub:"Walks, boarding, training and more. Message us on WhatsApp.", lfWhat:"What service does your pet need?", lfDetailsPh:"e.g. Medium dog, 2 years old, 3 nights boarding", mWhat:"Service", titlePh:"e.g. Weekend boarding", bizType:"Pet care", ...GENERIC_DEFS.en}}},
  other:{ label:{es:"Otro negocio de servicios", en:"Other service business"},
    services:L2(["Servicio 1","Servicio 2","Servicio 3"],["Service 1","Service 2","Service 3"]),
    options:L2(["Servicio 1","Servicio 2","Servicio 3","Otro"],["Service 1","Service 2","Service 3","Other"]),
    t:{es:{tagline:"Tu lema aquí", heroTitle:"Servicio de calidad, cuando lo necesitas.", heroSub:"Cuéntanos qué necesitas y te respondemos por WhatsApp.", lfWhat:"¿Qué necesitas?", lfDetailsPh:"Cuéntanos más detalles", mWhat:"Servicio", titlePh:"Ej. Nombre del trabajo", bizType:"Servicios", ...GENERIC_DEFS.es},
       en:{tagline:"Your tagline here", heroTitle:"Quality service, when you need it.", heroSub:"Tell us what you need and we'll reply on WhatsApp.", lfWhat:"What do you need?", lfDetailsPh:"Tell us more details", mWhat:"Service", titlePh:"e.g. Job name", bizType:"Services", ...GENERIC_DEFS.en}}}
};
const SV_REGIONS = ["Ahuachapán","Cabañas","Chalatenango","Cuscatlán","La Libertad","La Paz","La Unión","Morazán","San Miguel","San Salvador","San Vicente","Santa Ana","Sonsonate","Usulután","Fuera de El Salvador / Outside El Salvador"];
// code: [es name, en name, calling code, local digits, currency, tax name es, tax name en, tax %]
const COUNTRIES = {
  SV:["El Salvador","El Salvador","503",8,"$","IVA","VAT",13], GT:["Guatemala","Guatemala","502",8,"Q","IVA","VAT",12], HN:["Honduras","Honduras","504",8,"L","ISV","Sales tax",15],
  NI:["Nicaragua","Nicaragua","505",8,"C$","IVA","VAT",15], CR:["Costa Rica","Costa Rica","506",8,"₡","IVA","VAT",13], PA:["Panamá","Panama","507",8,"B/.","ITBMS","VAT",7],
  MX:["México","Mexico","52",10,"$","IVA","VAT",16], CO:["Colombia","Colombia","57",10,"$","IVA","VAT",19], EC:["Ecuador","Ecuador","593",9,"$","IVA","VAT",15],
  PE:["Perú","Peru","51",9,"S/","IGV","VAT",18], CL:["Chile","Chile","56",9,"$","IVA","VAT",19], AR:["Argentina","Argentina","54",10,"$","IVA","VAT",21],
  DO:["República Dominicana","Dominican Republic","1",10,"RD$","ITBIS","VAT",18], ES:["España","Spain","34",9,"€","IVA","VAT",21],
  US:["Estados Unidos","United States","1",10,"$","Impuesto","Tax",0], CA:["Canadá","Canada","1",10,"$","Impuesto","Tax",0], XX:["Otro país","Other country","",10,"$","Impuesto","Tax",0]
};

/* ---------- helpers ---------- */
const lines = s => String(s||"").split("\n").map(x=>x.trim()).filter(Boolean);
const safeImg = u => /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u||"") || /^[\w./-]+\.(png|jpe?g|svg|webp)$/i.test(u||"") ? u : "";
const hex2rgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(h||""); const n = m ? parseInt(m[1],16) : 0x14284B; return [n>>16&255, n>>8&255, n&255]; };
const rgb2hex = a => "#" + a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const lum = h => { const [r,g,b] = hex2rgb(h).map(v=>{v/=255; return v<=.03928 ? v/12.92 : Math.pow((v+.055)/1.055,2.4);}); return .2126*r+.7152*g+.0722*b; };
const shade = (h,f) => rgb2hex(hex2rgb(h).map(v=> f<0 ? v*(1+f) : v+(255-v)*f));
const ensureDark = h => { let c = h||"#14284B", i = 0; while (lum(c) > .22 && i++ < 12) c = shade(c,-.12); return c; };
const slugify = s => String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,30);
const initials = n => (String(n||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("") || "?").toUpperCase();
const bizUrl = (slug, hash="") => location.origin + location.pathname + (slug===DEFAULT_SLUG ? "" : "?b="+slug) + hash;

function drawIcon(name, color, size, img){
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d");
  const r = size*.22; g.fillStyle = color; g.beginPath(); g.roundRect ? g.roundRect(0,0,size,size,r) : g.rect(0,0,size,size); g.fill();
  if (img) {
    const pad = size*.14, box = size-2*pad; g.fillStyle = "#fff"; g.beginPath(); g.roundRect ? g.roundRect(pad,pad,box,box,r*.6) : g.rect(pad,pad,box,box); g.fill();
    const s = Math.min((box*.8)/img.width, (box*.8)/img.height), w = img.width*s, h = img.height*s;
    g.drawImage(img, (size-w)/2, (size-h)/2, w, h);
  } else {
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `700 ${size*.42}px Georgia, serif`; g.fillText(initials(name), size/2, size/2+size*.02);
  }
  return c.toDataURL("image/png");
}
const loadImg = src => new Promise((res,rej)=>{ const i = new Image(); i.onload = ()=>res(i); i.onerror = rej; i.src = src; });
async function logoFromFile(file){
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url); let w = 480;
    for (;;) {
      const s = Math.min(1, w/(img.naturalWidth||img.width||w)); const cw = Math.max(1,Math.round((img.naturalWidth||img.width||w)*s)), ch = Math.max(1,Math.round((img.naturalHeight||img.height||w)*s));
      const c = document.createElement("canvas"); c.width = cw; c.height = ch; c.getContext("2d").drawImage(img,0,0,cw,ch);
      const d = c.toDataURL("image/png"); if (d.length < 230000 || w <= 140) return d; w = Math.round(w*.7);
    }
  } finally { URL.revokeObjectURL(url); }
}

/* ---------- load + apply a business ---------- */
let bizCache = {};
async function loadBusiness(slug){
  const ck = "bz_profile_"+slug;
  try { const r = await rpc("bz_public_business",{p_slug:slug}); if (r) { store.set(ck, JSON.stringify(r)); return r; } return null; }
  catch(e){ try { const c = JSON.parse(store.get(ck)||"null"); if (c) return c; } catch(_){} throw e; }
}
function brandSubs(){ const p = BIZ.profile||{}; return {n:p.short_name||BIZ.name, cur:p.currency||"$", tax:(p.tax_name&&p.tax_name[lang])||"", pct:p.tax_pct||0, pwa:p.pwa_name||p.short_name||BIZ.name}; }
function applyBusiness(b){
  BIZ = b; const p = b.profile || {}, c1 = ensureDark((p.colors&&p.colors.primary)||"#14284B"), c2 = (p.colors&&p.colors.accent)||"#B8643A";
  const rs = document.documentElement.style; rs.setProperty("--blue",c1); rs.setProperty("--blue-d",shade(c1,-.28)); rs.setProperty("--orange",c2);
  CFG.name = b.name; CFG.wa = p.wa || ""; CFG.phoneLabel = p.phone_label || (p.wa ? "+"+p.wa : "");
  CFG.icon = safeImg(p.icon_url) || drawIcon(b.name, c1, 192);
  CFG.logo = safeImg(p.logo_url); CFG.logoDark = safeImg(p.logo_dark_url);
  for (const L of ["es","en"]) {
    const ov = {...((p.t||{})[L]||{})};
    const rl = (p.region_label||{})[L], pl = (p.place_label||{})[L];
    if (rl) { ov.lfDepto = rl; ov.rDepto = rl; }
    if (pl) { ov.lfMuni = pl; ov.rMuni = pl; }
    I18N[L] = {...BASE_I18N[L], ...ov};
  }
  if (!store.get("em_lang") && (p.default_lang==="es"||p.default_lang==="en")) lang = p.default_lang;
  const ic = $("#brandIc"); if (ic) ic.src = CFG.icon; const nm = $("#brandNm"); if (nm) nm.textContent = b.name;
  const setMeta = (sel, attr, val) => { let el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
  setMeta('meta[name="theme-color"]',"content",c1);
  setMeta('meta[name="apple-mobile-web-app-title"]',"content",(p.pwa_name||p.short_name||b.name).slice(0,14));
  setMeta('link[rel="icon"]',"href",CFG.icon); const lnk = document.querySelector('link[rel="icon"]'); if (lnk) lnk.type = /\.svg$/i.test(CFG.icon) ? "image/svg+xml" : "image/png";
  if (SLUG !== "emerson") {
    setMeta('link[rel="apple-touch-icon"]',"href",safeImg(p.icon_url) ? p.icon_url : drawIcon(b.name,c1,180));
    const icon512 = safeImg(p.icon_url) || drawIcon(b.name,c1,512);
    const man = {name:b.name+" · Panel", short_name:(p.pwa_name||p.short_name||b.name).slice(0,12), id:location.pathname+"?b="+SLUG, start_url:location.origin+location.pathname+"?b="+SLUG+"#/admin", scope:location.origin+location.pathname,
      display:"standalone", orientation:"portrait", background_color:c1, theme_color:c1,
      icons:[{src:icon512,sizes:"512x512",type:"image/png",purpose:"any"},{src:icon512,sizes:"512x512",type:"image/png",purpose:"maskable"}]};
    setMeta('link[rel="manifest"]',"href",URL.createObjectURL(new Blob([JSON.stringify(man)],{type:"application/manifest+json"})));
  }
}
function brandChrome(){
  document.body.classList.toggle("plat", !SLUG || location.hash === "#/start");
  if (!BIZ) return;
  const p = BIZ.profile||{}, tag = t("tagline");
  document.title = BIZ.name + (tag ? " · " + tag : "");
  const ds = document.querySelector('meta[name="description"]'); if (ds) ds.content = t("heroSub") || BIZ.name;
}
{ const _ac = applyChrome; applyChrome = function(){ _ac(); brandChrome(); }; }

/* ---------- wizard / settings form ---------- */
let wiz = null;   // working copy of the form
const WIZ_TEXT_FIELDS = ["tag","ht","hs","what","dph","mwhat","tph","biz","w","i","x","n"];
function stateFromPreset(key){
  const P = PRESETS[key] || PRESETS.other, s = {preset:key};
  for (const L of ["es","en"]) { const t_ = P.t[L];
    Object.assign(s, {["tag_"+L]:t_.tagline, ["ht_"+L]:t_.heroTitle, ["hs_"+L]:t_.heroSub, ["what_"+L]:t_.lfWhat, ["dph_"+L]:t_.lfDetailsPh, ["mwhat_"+L]:t_.mWhat, ["tph_"+L]:t_.titlePh, ["biz_"+L]:t_.bizType,
      ["w_"+L]:t_.defWarranty, ["i_"+L]:t_.defIncl, ["x_"+L]:t_.defExcl, ["n_"+L]:t_.defNotes}); }
  s.svc_es = P.services.map(x=>x.es).join("\n"); s.svc_en = P.services.map(x=>x.en).join("\n");
  s.opt_es = P.options.map(x=>x.es).join("\n"); s.opt_en = P.options.map(x=>x.en).join("\n");
  return s;
}
function stateForCountry(cc, cur){
  const C = COUNTRIES[cc] || COUNTRIES.XX;
  const s = {country:cc, calling_code:C[2], local_digits:C[3], currency:C[4], tax_es:C[5], tax_en:C[6], tax_pct:C[7],
    region_es: cc==="SV" ? "Departamento" : "Región / ciudad", region_en: cc==="SV" ? "Department" : "Region / city",
    place_es: cc==="SV" ? "Municipio / colonia" : "Zona / colonia", place_en: cc==="SV" ? "Town / neighborhood" : "Area / neighborhood"};
  if (!cur || !cur.regions || cur.regions === SV_REGIONS.join("\n")) s.regions = cc==="SV" ? SV_REGIONS.join("\n") : "";
  return s;
}
function newWizState(){
  return {name:"", short_name:"", slug:"", slugTouched:false, wa_input:"", color1:"#14284B", color2:"#B8643A", logo_url:"", default_lang:"auto", main:lang, _ed:{},
    ...stateForCountry("SV"), ...stateFromPreset("home")};
}
function stateFromBusiness(b){
  const p = b.profile||{}, T = p.t||{}, g = (L,k)=> (T[L]||{})[k] || "";
  const s = {name:b.name, short_name:p.short_name||"", slug:b.slug, wa_input:p.wa||"", color1:(p.colors||{}).primary||"#14284B", color2:(p.colors||{}).accent||"#B8643A", logo_url:p.logo_url||"", logo_dark_url:p.logo_dark_url||"", icon_url:p.icon_url||"",
    default_lang:p.default_lang||"auto", preset:p.preset||"other", country:p.country||"XX", calling_code:p.calling_code||"", local_digits:p.local_digits||8, currency:p.currency||"$",
    tax_es:(p.tax_name||{}).es||"IVA", tax_en:(p.tax_name||{}).en||"VAT", tax_pct:p.tax_pct||0, phone_label:p.phone_label||"", pwa_name:p.pwa_name||"",
    regions:(p.regions||[]).join("\n"), region_es:(p.region_label||{}).es||"", region_en:(p.region_label||{}).en||"", place_es:(p.place_label||{}).es||"", place_en:(p.place_label||{}).en||"",
    svc_es:(p.services||[]).map(x=>x.es).join("\n"), svc_en:(p.services||[]).map(x=>x.en).join("\n"), opt_es:(p.options||[]).map(x=>x.es).join("\n"), opt_en:(p.options||[]).map(x=>x.en).join("\n")};
  for (const L of ["es","en"]) Object.assign(s, {["tag_"+L]:g(L,"tagline"), ["ht_"+L]:g(L,"heroTitle"), ["hs_"+L]:g(L,"heroSub"), ["what_"+L]:g(L,"lfWhat"), ["dph_"+L]:g(L,"lfDetailsPh"), ["mwhat_"+L]:g(L,"mWhat"),
    ["tph_"+L]:g(L,"titlePh"), ["biz_"+L]:g(L,"bizType"), ["w_"+L]:g(L,"defWarranty"), ["i_"+L]:g(L,"defIncl"), ["x_"+L]:g(L,"defExcl"), ["n_"+L]:g(L,"defNotes")});
  // keep any overrides the form does not edit (e.g. custom WhatsApp messages)
  s._extraT = {es:{...(T.es||{})}, en:{...(T.en||{})}};
  return s;
}
function fmtPhone(d, cc){
  if (!d) return ""; if (cc && d.startsWith(cc)) { const r = d.slice(cc.length); return "+"+cc+" "+(r.length===8 ? r.slice(0,4)+" "+r.slice(4) : r); } return "+"+d;
}
function profileFromState(s){
  let d = digits(s.wa_input); if (s.calling_code && d.length === Number(s.local_digits)) d = s.calling_code + d;
  const pairs = (a,b) => { const A = lines(a), B = lines(b), n = Math.max(A.length,B.length); return Array.from({length:n},(_,i)=>({es:A[i]||B[i]||"", en:B[i]||A[i]||""})); };
  const T = {es:{...((s._extraT||{}).es||{})}, en:{...((s._extraT||{}).en||{})}};
  for (const L of ["es","en"]) Object.assign(T[L], {tagline:s["tag_"+L], heroTitle:s["ht_"+L], heroSub:s["hs_"+L], lfWhat:s["what_"+L], lfDetailsPh:s["dph_"+L], mWhat:s["mwhat_"+L], titlePh:s["tph_"+L], bizType:s["biz_"+L],
    defWarranty:s["w_"+L], defIncl:s["i_"+L], defExcl:s["x_"+L], defNotes:s["n_"+L]});
  const p = {short_name:s.short_name.trim()||s.name.trim(), pwa_name:(s.pwa_name||s.short_name||s.name).trim().slice(0,14), preset:s.preset, country:s.country, country_name:(COUNTRIES[s.country]||COUNTRIES.XX)[lang==="en"?1:0],
    calling_code:s.calling_code, local_digits:Number(s.local_digits)||8, currency:s.currency||"$", tax_name:{es:s.tax_es||"IVA", en:s.tax_en||"VAT"}, tax_pct:Number(s.tax_pct)||0,
    wa:d, phone_label:fmtPhone(d, s.calling_code), colors:{primary:s.color1, accent:s.color2}, logo_url:s.logo_url||"", logo_dark_url:s.logo_dark_url||"", icon_url:s.icon_url||"",
    default_lang:s.default_lang, services:pairs(s.svc_es,s.svc_en), options:pairs(s.opt_es,s.opt_en), regions:lines(s.regions),
    region_label:{es:s.region_es, en:s.region_en}, place_label:{es:s.place_es, en:s.place_en}, t:T};
  return p;
}
function readWiz(){
  document.querySelectorAll("[data-f]").forEach(el => { wiz[el.dataset.f] = el.value; });
  return wiz;
}
function profileForm(mode, part){
  const s = wiz, create = mode === "create", ML = s.main || lang;
  const A = (k,lab,extra="") => `<label>${lab}<input data-f="${k}" value="${esc(s[k])}" ${extra}></label>`;
  const bi = (base,lab,ta=false,rows=3) => { const kEs = base+"_es", kEn = base+"_en"; return `<div class="biling"><div class="bl">${lab}</div><div class="two">
      <label><small>${t("colEs")}</small>${ta?`<textarea data-f="${kEs}" rows="${rows}">${esc(s[kEs])}</textarea>`:`<input data-f="${kEs}" value="${esc(s[kEs])}">`}</label>
      <label><small>${t("colEn")}</small>${ta?`<textarea data-f="${kEn}" rows="${rows}">${esc(s[kEn])}</textarea>`:`<input data-f="${kEn}" value="${esc(s[kEn])}">`}</label></div></div>`; };
  const one = (base,lab,ta=false,rows=3) => { const k = base+"_"+ML; return `<label style="margin-top:12px">${lab}${ta?`<textarea data-f="${k}" rows="${rows}">${esc(s[k])}</textarea>`:`<input data-f="${k}" value="${esc(s[k])}">`}</label>`; };
  const F = create ? one : bi;
  const secBasics = () => `
    ${A("name",t("fName"),'autocomplete="organization"')}
    <div style="margin-top:12px">${A("short_name",t("fShort"))}</div><div class="hint">${t("fShortHint")}</div>
    <div class="row" style="margin-top:12px"><label>${t("fCountry")}<select data-f="country">${Object.entries(COUNTRIES).map(([k,v])=>`<option value="${k}" ${s.country===k?"selected":""}>${v[lang==="en"?1:0]}</option>`).join("")}</select></label>
      <label>${t("fWa")}<input data-f="wa_input" type="tel" inputmode="tel" value="${esc(s.wa_input)}" placeholder="${s.calling_code?"+"+s.calling_code+" 7000 0000":"+1 555 000 0000"}"></label></div>
    <div class="hint">${t("fWaHint")}</div>
    ${create?`<label style="margin-top:12px">${t("fPreset")}<select data-f="preset" id="presetSel">${Object.entries(PRESETS).map(([k,v])=>`<option value="${k}" ${s.preset===k?"selected":""}>${v.label[lang]}</option>`).join("")}</select></label>
      <label style="margin-top:12px">${t("fMain")}<select data-f="main"><option value="es" ${ML==="es"?"selected":""}>${t("langEs")}</option><option value="en" ${ML==="en"?"selected":""}>${t("langEn")}</option></select></label><div class="hint">${t("fMainHint")}</div>`:""}`;
  const secBrand = () => `
    <div class="pv" id="pv"></div><div class="hint" style="margin:-4px 0 10px">${t("prevHint")}</div>
    <div class="row"><label>${t("fColor1")}<input data-f="color1" type="color" value="${esc(s.color1)}"></label><label>${t("fColor2")}<input data-f="color2" type="color" value="${esc(s.color2)}"></label></div>
    <label style="margin-top:12px">${t("fLogo")}<input type="file" id="logoIn" accept="image/*"></label><div class="hint">${t("fLogoHint")}</div>
    ${s.logo_url?`<div style="display:flex;align-items:center;gap:10px;margin-top:8px"><img src="${esc(safeImg(s.logo_url))}" alt="" style="height:44px;max-width:180px;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:8px;padding:4px"><button type="button" class="btn ghost sm" id="logoRm">${t("fLogoRemove")}</button></div>`:""}`;
  const secPage = () => `${F("tag",t("fTag"))}${F("ht",t("fHeroT"))}${F("hs",t("fHeroS"),true,2)}${F("svc",t("fServices"),true,5)}`;
  const secForm = () => `${F("what",t("fWhatQ"))}${F("opt",t("fOptions"),true,6)}${create?"":F("dph",t("fDetailsPh"))}
    ${create?`<details class="adv"><summary>${t("areasOpt")}</summary><textarea data-f="regions" rows="4">${esc(s.regions)}</textarea><div class="hint">${t("areasHint")}</div></details>`
      :`<label style="margin-top:10px">${t("fRegions")}<textarea data-f="regions" rows="4">${esc(s.regions)}</textarea></label>${bi("region",t("fRegionLbl"))}${bi("place",t("fPlaceLbl"))}`}`;
  const secProp = () => `${bi("biz",t("fBizType"))}
    <div class="row">${A("currency",t("fCurrency"),'maxlength="4"')}${A("tax_pct",t("fTaxPct"),'type="number" step="0.01" inputmode="decimal"')}</div>
    ${bi("tax",t("fTaxName"))}${bi("w",t("fWarranty"),true,2)}${bi("i",t("fIncl"),true,3)}${bi("x",t("fExcl"),true,3)}${bi("n",t("fNotes"),true,3)}${bi("tph","Placeholder: "+t("title"))}`;
  const secLang = () => `<label>${t("fLangDef")}<select data-f="default_lang"><option value="auto" ${s.default_lang==="auto"?"selected":""}>${t("langAuto")}</option><option value="es" ${s.default_lang==="es"?"selected":""}>${t("langEs")}</option><option value="en" ${s.default_lang==="en"?"selected":""}>${t("langEn")}</option></select></label>`;
  const secReview = () => { const svc = lines(s["svc_"+ML]), opt = lines(s["opt_"+ML]); const url = location.host+location.pathname+"?b=";
    return `<div class="review">
      <div class="pv" id="pv"></div>
      <dl><dt>${t("revName")}</dt><dd>${esc(s.name)}</dd><dt>${t("revWa")}</dt><dd>${esc(fmtPhone((s.calling_code && digits(s.wa_input).length===Number(s.local_digits) ? s.calling_code : "")+digits(s.wa_input), s.calling_code))}</dd>
      <dt>${t("revServices")}</dt><dd>${svc.map(esc).join(", ")||"—"}</dd><dt>${t("revOptions")}</dt><dd>${opt.map(esc).join(", ")||"—"}</dd></dl></div>
      <label style="margin-top:12px">${t("fSlug")}<div class="slugrow"><span>${esc(url)}</span><input data-f="slug" id="slugIn" value="${esc(s.slug)}" autocapitalize="none" autocomplete="off"></div></label><div class="hint">${t("fSlugHint")}</div>
      <div class="hint" style="margin-top:12px">${t("editLater")}</div>`; };
  const box = (title, inner) => `<div class="fs"><h3>${title}</h3>${inner}</div>`;
  if (part === "basics") return secBasics();
  if (part === "look") return secBrand();
  if (part === "page") return secPage();
  if (part === "form") return secForm();
  if (part === "review") return secReview();
  return box(t("sec_biz"), secBasics()) + box(t("sec_brand"), secBrand()) + box(t("sec_page"), secPage()) + box(t("sec_form"), secForm()) + box(t("sec_prop"), secProp()) + box(t("sec_lang"), secLang());
}
function bindProfileForm(mode){
  const pv = () => { readWiz(); const c1 = ensureDark(wiz.color1), el = $("#pv"); if (!el) return;
    const ic = safeImg(wiz.icon_url) && !wiz._iconStale ? wiz.icon_url : drawIcon(wiz.name||"?", c1, 96);
    el.innerHTML = `<div class="pvbar" style="background:${esc(c1)}"><img src="${ic}" alt=""><b>${esc(wiz.name||"…")}</b><span style="background:${esc(wiz.color2)}">WhatsApp</span></div>`; };
  const form = document.querySelector("#wizForm");
  form.addEventListener("input", e => {
    readWiz();
    if (mode==="create" && e.target.dataset.f==="name" && !wiz.slugTouched) { wiz.slug = slugify(wiz.name); const si = $("#slugIn"); if (si) si.value = wiz.slug; }
    if (e.target.dataset.f==="slug") { wiz.slugTouched = true; wiz.slug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g,""); if (wiz.slug !== e.target.value) e.target.value = wiz.slug; }
    if (e.target.dataset.f==="color1" || e.target.dataset.f==="color2" || e.target.dataset.f==="name") wiz._iconStale = true;
    const mm = /^([a-z]+)_(es|en)$/.exec(e.target.dataset.f||""); if (mm && wiz._ed) wiz._ed[mm[1]] = true;
    pv();
  });
  form.addEventListener("change", e => {
    readWiz();
    if (e.target.dataset.f==="country") { Object.assign(wiz, stateForCountry(wiz.country, wiz)); rerenderForm(mode); }
    if (e.target.dataset.f==="preset") { Object.assign(wiz, stateFromPreset(wiz.preset)); wiz._ed = {}; rerenderForm(mode); }
  });
  const li = $("#logoIn"); if (li) li.onchange = async e => { const f = e.target.files[0]; if (!f) return; readWiz(); try { wiz.logo_url = await logoFromFile(f); wiz._iconStale = true; rerenderForm(mode); } catch(err){ toast(t("saveErr")); } };
  const lr = $("#logoRm"); if (lr) lr.onclick = () => { readWiz(); wiz.logo_url = ""; wiz._iconStale = true; rerenderForm(mode); };
  pv();
}
function rerenderForm(mode){ const y = window.scrollY; $("#wizForm").innerHTML = profileForm(mode, mode==="create" ? WSTEPS[wizStep].id : undefined); bindProfileForm(mode); window.scrollTo(0,y); }
async function finalizeProfile(){
  readWiz();
  const c1 = ensureDark(wiz.color1);
  if (!wiz.icon_url || wiz._iconStale) {
    let img = null; if (wiz.logo_url) { try { img = await loadImg(wiz.logo_url); } catch(e){} }
    wiz.icon_url = drawIcon(wiz.name, c1, 512, img); wiz._iconStale = false;
  }
  return profileFromState(wiz);
}

/* ---------- #/start : create a business (3 phases, 5 steps) ---------- */
let created = null, wizStep = 0;
const WSTEPS = [{id:"basics", ph:0},{id:"look", ph:0},{id:"page", ph:1},{id:"form", ph:1},{id:"review", ph:2}];
function syncOtherLang(){
  const ML = wiz.main || lang, O = ML === "es" ? "en" : "es";
  for (const b of ["tag","ht","hs","svc","what","opt","dph"]) if (wiz._ed && wiz._ed[b]) wiz[b+"_"+O] = wiz[b+"_"+ML];
  wiz.default_lang = ML;
}
function stepError(id){
  readWiz();
  if (id === "basics") { if (wiz.name.trim().length < 2) return t("needName"); if (digits(wiz.wa_input).length < 7) return t("needWa"); }
  if (id === "review") { wiz.slug = (wiz.slug || slugify(wiz.name)).toLowerCase(); if (!/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(wiz.slug)) return t("needSlug"); }
  return "";
}
function viewStart(){
  if (created) return viewCreated();
  if (!wiz) { wiz = newWizState(); wizStep = 0; }
  const st = WSTEPS[wizStep], last = wizStep === WSTEPS.length-1, ph = st.ph;
  if (st.id === "review" && !wiz.slug) wiz.slug = slugify(wiz.name);
  $("#app").innerHTML = `<div class="wrap" style="padding-top:18px">
    <div class="phases">${[0,1,2].map(i=>`<div class="phase ${i<ph?"done":i===ph?"cur":""}"><span>${i<ph?"✓":i+1}</span><b>${t("ph"+(i+1))}</b></div>`).join("")}</div>
    <div class="pbar"><i style="width:${Math.round((wizStep+1)/WSTEPS.length*100)}%"></i></div>
    <div class="stepmeta">${t("phaseOf").replace("{a}",ph+1)} · ${t("stepOf").replace("{a}",wizStep+1).replace("{b}",WSTEPS.length)}</div>
    <h2 style="margin:4px 0 4px">${t("st_"+st.id)}</h2><p style="margin:0 0 14px;color:var(--muted)">${t("stSub_"+st.id)}</p>
    <form id="wizForm" onsubmit="return false" class="jf fs">${profileForm("create", st.id)}</form>
    <div class="err" id="wErr" style="margin-top:8px"></div>
    <div class="actions">${wizStep>0?`<button class="btn ghost" id="wBack">${t("back")}</button>`:""}
      <button class="btn ${last?"org":"pri"}" id="wNext" style="flex:1">${last?t("create"):t("next")}</button></div></div>`;
  bindProfileForm("create");
  if (wizStep === 0 && !wiz.name) { const n = $("[data-f=name]"); if (n) n.focus(); }
  const err = m => { $("#wErr").textContent = m; };
  if ($("#wBack")) $("#wBack").onclick = () => { readWiz(); wizStep--; viewStart(); window.scrollTo(0,0); };
  $("#wNext").onclick = async () => {
    err(""); const e0 = stepError(st.id); if (e0) return err(e0);
    if (!last) { wizStep++; viewStart(); window.scrollTo(0,0); return; }
    const btn = $("#wNext"); btn.disabled = true; btn.textContent = t("creating");
    try {
      syncOtherLang();
      const profile = await finalizeProfile();
      const r = await rpc("bz_create_business",{p:{slug:wiz.slug, name:wiz.name.trim(), profile}});
      created = {slug:r.slug, code:r.code}; wiz = null; wizStep = 0; viewCreated();
    } catch(e){
      btn.disabled = false; btn.textContent = t("create");
      err(/slug taken/.test(e.message) ? t("slugTaken") : /bad slug/.test(e.message) ? t("needSlug") : /whatsapp/i.test(e.message) ? t("needWa") : t("saveErr"));
    }
  };
}
function copyBtn(id, getText){
  const b = $("#"+id); if (!b) return;
  b.onclick = async () => { const x = getText(); try { await navigator.clipboard.writeText(x); } catch(e){ const ta = document.createElement("textarea"); ta.value = x; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); } toast(t("copied")); };
}
function viewCreated(){
  const pub = bizUrl(created.slug), adm = bizUrl(created.slug, "#/admin");
  $("#app").innerHTML = `<div class="wrap" style="padding-top:18px"><h2 style="margin:0 0 12px">${t("doneTitle")}</h2>
    <div class="fs" style="margin-bottom:14px"><h3>${t("doneCode")}</h3><div class="bigcode">${esc(created.code)}</div>
      <div class="hint" style="color:#B35A00">${t("doneCodeWarn")}</div><button class="btn ghost sm" id="cpCode" style="margin-top:8px">${t("copy")}</button></div>
    <div class="fs"><h3>${t("doneLinks")}</h3>
      <div class="linkrow"><b>${t("linkPublic")}</b><a href="${esc(pub)}">${esc(pub)}</a><button class="btn ghost sm" id="cpPub">${t("copy")}</button></div>
      <div class="linkrow"><b>${t("linkPanel")}</b><a href="${esc(adm)}">${esc(adm)}</a><button class="btn ghost sm" id="cpAdm">${t("copy")}</button></div></div>
    <div class="actions"><button class="btn pri" id="goPanel" style="flex:1">${t("openPanel")}</button></div></div>`;
  copyBtn("cpCode",()=>created.code); copyBtn("cpPub",()=>pub); copyBtn("cpAdm",()=>adm);
  $("#goPanel").onclick = () => { store.set("bz_code_"+created.slug, created.code); const u = adm; created = null; location.href = u; };
}

/* ---------- #/admin/negocio : edit my business ---------- */
function viewBusiness(){
  if (!code) return viewLogin();
  if (!wiz || wiz._slug !== SLUG) { wiz = stateFromBusiness(BIZ); wiz._slug = SLUG; }
  const pub = bizUrl(SLUG), adm = bizUrl(SLUG, "#/admin");
  $("#app").innerHTML = `<div class="wrap" style="padding-top:18px">
    <div class="toolbar" style="justify-content:space-between"><h2 style="margin:0">${t("settingsTitle")}</h2><button class="btn ghost sm" id="out">${t("logout")}</button></div>
    ${adminTabs("biz")}
    <div class="fs" style="margin-bottom:14px"><h3>${t("yourLinks")}</h3>
      <div class="linkrow"><b>${t("linkPublic")}</b><a href="${esc(pub)}" target="_blank" rel="noopener">${esc(pub)}</a><button class="btn ghost sm" id="cpPub">${t("copy")}</button></div>
      <div class="linkrow"><b>${t("linkPanel")}</b><a href="${esc(adm)}">${esc(adm)}</a><button class="btn ghost sm" id="cpAdm">${t("copy")}</button></div></div>
    <form id="wizForm" onsubmit="return false" class="jf">${profileForm("edit")}</form>
    <div class="fs" style="margin-top:14px"><button class="btn ghost" id="rot">${t("rotate")}</button><div id="rotOut"></div></div>
    <div class="actions"><button class="btn pri" id="bSave" style="flex:1">${t("save")}</button></div></div>
    <footer>${footerTxt()}</footer>`;
  bindProfileForm("edit");
  $("#out").onclick = () => { clearCode(); wiz = null; location.hash = "#/"; };
  copyBtn("cpPub",()=>pub); copyBtn("cpAdm",()=>adm);
  $("#rot").onclick = async () => {
    if (!confirm(t("confirmRotate"))) return;
    try { const nc = await orpc("rotate_code"); code = nc; store.set(CODE_KEY, nc);
      $("#rotOut").innerHTML = `<div class="hint" style="margin-top:10px">${t("rotateDone")}</div><div class="bigcode">${esc(nc)}</div>`; } catch(e){ toast(t("saveErr")); }
  };
  $("#bSave").onclick = async () => {
    readWiz(); if (wiz.name.trim().length < 2) return toast(t("needName"));
    if (digits(wiz.wa_input).length < 7) return toast(t("needWa"));
    const btn = $("#bSave"); btn.disabled = true;
    try {
      const profile = await finalizeProfile();
      const r = await orpc("update_business",{p_name:wiz.name.trim(), p_profile:profile});
      store.set("bz_profile_"+SLUG, JSON.stringify(r)); applyBusiness(r); wiz = null; toast(t("settingsSaved")); viewBusiness();
    } catch(e){ toast(t("saveErr")); btn.disabled = false; }
  };
}

/* ---------- boot ---------- */
async function boot(){
  if (!SLUG || (location.hash || "") === "#/start") return route();
  $("#app").innerHTML = `<div class="wrap"><div class="spin">${t("loading")}</div></div>`;
  try {
    const b = await loadBusiness(SLUG);
    if (!b) { $("#app").innerHTML = `<div class="wrap"><div class="empty" style="margin-top:30px">${t("notFoundBiz")}<br><a href="#/start">${t("makeYours")}</a></div></div>`; return; }
    applyBusiness(b);
  } catch(e){ $("#app").innerHTML = `<div class="wrap"><div class="empty" style="margin-top:30px">${t("saveErr")}</div></div>`; return; }
  route();
}
window.addEventListener("DOMContentLoaded", boot);
