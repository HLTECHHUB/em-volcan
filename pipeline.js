/* Emerson Mendoza – Solicitudes → Propuesta → Trabajo
   Loaded after the main script in index.html. */

Object.assign(I18N.es, {
  tabReqs:"Solicitudes", tabJobs:"Trabajos", newReq:"+ Nueva solicitud", reqs:"Solicitudes",
  r_nueva:"Nueva", r_propuesta_enviada:"Propuesta enviada", r_propuesta_aceptada:"Propuesta aceptada",
  r_trabajo_iniciado:"Trabajo iniciado", r_trabajo_finalizado:"Trabajo finalizado", r_descartada:"Descartada",
  noReqs:"Aún no hay solicitudes. Llegan aquí cuando alguien llena el formulario de la página, o agrégalas tú con \"+ Nueva solicitud\".",
  noName:"Sin nombre", fromWeb:"Desde la página web", manual:"Agregada a mano", saw:"Vio el trabajo",
  reqInfo:"Datos del cliente", rName:"Nombre", rPhone:"Teléfono / WhatsApp", rWhat:"¿Qué necesita?", rWhen:"¿Para cuándo?",
  rDepto:"Departamento", rMuni:"Municipio / colonia / dirección", rDetails:"Detalles",
  progress:"Progreso", nextStep:"Siguiente paso", chatClient:"Escribir al cliente", callClient:"Llamar",
  ns_nueva:"Prepara la propuesta con precios, tiempo y condiciones.", ns_nueva_has:"La propuesta está lista. Envíala al cliente por WhatsApp o en PDF.",
  ns_propuesta_enviada:"Cuando el cliente diga que sí, márcala como aceptada. Se creará el trabajo automáticamente.",
  ns_propuesta_aceptada:"Cuando empieces la obra, marca el trabajo como iniciado.",
  ns_trabajo_iniciado:"Al terminar, márcalo como finalizado y agrega las fotos de después.",
  ns_trabajo_finalizado:"¡Trabajo terminado! Agrega fotos de antes y después y compártelo en la página.",
  ns_descartada:"Esta solicitud está descartada.",
  createProp:"Crear propuesta", editProp:"Ver / editar propuesta", markSent:"Marcar como enviada",
  markAccepted:"✓ Propuesta aceptada", markStarted:"▶ Trabajo iniciado", markFinished:"✓ Trabajo finalizado",
  openJob:"Ver trabajo", addPhotos:"Agregar fotos", changeStatus:"Cambiar estado", discard:"Descartar", reopen:"Reabrir",
  confirmDelReq:"¿Eliminar esta solicitud?", jobCreated:"Trabajo creado ✓", statusSaved:"Estado actualizado ✓",
  needProp:"Primero crea la propuesta.", dbMissing:"Las solicitudes aún no están activadas en la base de datos.",
  stNew:"Nuevas", stSent:"Enviadas", stAccepted:"Aceptadas", stWon:"Valor aceptado",
  propTitle:"Propuesta", pNumber:"No.", pAuto:"(se asigna al guardar)", pDate:"Fecha", pValid:"Válida por (días)", pLang:"Idioma del documento",
  pClient:"Cliente", pAddress:"Dirección del trabajo", pProject:"Proyecto", pTitle:"Título del proyecto", pScope:"Alcance del trabajo",
  pScopePh:"Describe qué se va a hacer, paso a paso.", pItems:"Partidas (mano de obra y materiales)",
  pType:"Tipo", tLabor:"Mano de obra", tMat:"Material", pDesc:"Descripción", pQty:"Cant.", pUnit:"Unidad", pPrice:"Precio {cur}", pAddItem:"+ Agregar partida",
  pLaborT:"Mano de obra", pMatT:"Materiales", pSubtotal:"Subtotal", pDiscount:"Descuento ({cur})", pIva:"Incluir {tax} ({pct}%)", pTotal:"TOTAL",
  pTime:"Tiempo", pStart:"Inicio estimado", pDuration:"Duración (días hábiles)",
  pPay:"Pago", pDeposit:"Anticipo (%)", pPayTerms:"Forma de pago", pWarranty:"Garantía",
  pIncl:"Incluye", pExcl:"No incluye", pNotes:"Notas y condiciones",
  savePdf:"Descargar PDF", sharePdf:"Enviar PDF", sendSummary:"Enviar resumen por WhatsApp", makingPdf:"Creando PDF…",
  propSaved:"Propuesta guardada ✓", autoSent:"Estado: Propuesta enviada",
  shareHow:"Enviar propuesta", shareHowSub:"\"Enviar PDF\" abre el menú del teléfono: elige WhatsApp y el cliente.",
  defWarranty:"Garantía sobre el trabajo realizado.",
  defIncl:"Mano de obra y materiales listados en esta propuesta.",
  defExcl:"Trabajos no descritos en esta propuesta.",
  defNotes:"Los precios pueden cambiar si cambia el alcance del trabajo. Lo adicional se cotiza por separado.",
  defPay:"{d}% de anticipo para materiales al aceptar. Saldo al finalizar el trabajo.",
  sumHello:"Hola {n}, aquí está su propuesta", sumValid:"Válida hasta", sumDeposit:"Anticipo",
  unitDef:"global"
});
Object.assign(I18N.en, {
  tabReqs:"Requests", tabJobs:"Jobs", newReq:"+ New request", reqs:"Requests",
  r_nueva:"New", r_propuesta_enviada:"Proposal sent", r_propuesta_aceptada:"Proposal accepted",
  r_trabajo_iniciado:"Job started", r_trabajo_finalizado:"Job finished", r_descartada:"Discarded",
  noReqs:"No requests yet. They show up here when someone fills out the website form, or add one with \"+ New request\".",
  noName:"No name", fromWeb:"From the website", manual:"Added by hand", saw:"Saw the job",
  reqInfo:"Client details", rName:"Name", rPhone:"Phone / WhatsApp", rWhat:"What do they need?", rWhen:"When?",
  rDepto:"Department", rMuni:"Town / neighborhood / address", rDetails:"Details",
  progress:"Progress", nextStep:"Next step", chatClient:"Message client", callClient:"Call",
  ns_nueva:"Prepare the proposal with prices, timing and terms.", ns_nueva_has:"The proposal is ready. Send it to the client on WhatsApp or as a PDF.",
  ns_propuesta_enviada:"When the client says yes, mark it accepted. A job is created automatically.",
  ns_propuesta_aceptada:"When you start the work, mark the job as started.",
  ns_trabajo_iniciado:"When done, mark it finished and add the after photos.",
  ns_trabajo_finalizado:"Job done! Add before & after photos and share it on the website.",
  ns_descartada:"This request is discarded.",
  createProp:"Create proposal", editProp:"View / edit proposal", markSent:"Mark as sent",
  markAccepted:"✓ Proposal accepted", markStarted:"▶ Job started", markFinished:"✓ Job finished",
  openJob:"Open job", addPhotos:"Add photos", changeStatus:"Change status", discard:"Discard", reopen:"Reopen",
  confirmDelReq:"Delete this request?", jobCreated:"Job created ✓", statusSaved:"Status updated ✓",
  needProp:"Create the proposal first.", dbMissing:"Requests aren't switched on in the database yet.",
  stNew:"New", stSent:"Sent", stAccepted:"Accepted", stWon:"Accepted value",
  propTitle:"Proposal", pNumber:"No.", pAuto:"(assigned on save)", pDate:"Date", pValid:"Valid for (days)", pLang:"Document language",
  pClient:"Client", pAddress:"Job address", pProject:"Project", pTitle:"Project title", pScope:"Scope of work",
  pScopePh:"Describe what will be done, step by step.", pItems:"Line items (labor and materials)",
  pType:"Type", tLabor:"Labor", tMat:"Material", pDesc:"Description", pQty:"Qty", pUnit:"Unit", pPrice:"Price {cur}", pAddItem:"+ Add line",
  pLaborT:"Labor", pMatT:"Materials", pSubtotal:"Subtotal", pDiscount:"Discount ({cur})", pIva:"Include {tax} ({pct}%)", pTotal:"TOTAL",
  pTime:"Timing", pStart:"Estimated start", pDuration:"Duration (work days)",
  pPay:"Payment", pDeposit:"Deposit (%)", pPayTerms:"Payment terms", pWarranty:"Warranty",
  pIncl:"Includes", pExcl:"Not included", pNotes:"Notes & conditions",
  savePdf:"Download PDF", sharePdf:"Send PDF", sendSummary:"Send summary on WhatsApp", makingPdf:"Creating PDF…",
  propSaved:"Proposal saved ✓", autoSent:"Status: Proposal sent",
  shareHow:"Send proposal", shareHowSub:"\"Send PDF\" opens your phone's share menu: pick WhatsApp and the client.",
  defWarranty:"Warranty on the work performed.",
  defIncl:"Labor and materials listed in this proposal.",
  defExcl:"Work not described in this proposal.",
  defNotes:"Prices may change if the scope of work changes. Anything additional is quoted separately.",
  defPay:"{d}% deposit for materials on acceptance. Balance when the job is finished.",
  sumHello:"Hi {n}, here is your proposal", sumValid:"Valid until", sumDeposit:"Deposit",
  unitDef:"lot"
});

const REQ_FLOW = ["nueva","propuesta_enviada","propuesta_aceptada","trabajo_iniciado","trabajo_finalizado"];
const REQ_ALL = [...REQ_FLOW, "descartada"];
const JOB_FOR = { propuesta_aceptada:"pendiente", trabajo_iniciado:"en_progreso", trabajo_finalizado:"terminado" };
let reqs = [], reqsOk = true, editingReq = null, reqFilter = "";

async function loadReqs(){
  try { reqs = await orpc("list_requests") || []; reqsOk = true; }
  catch(e){ reqs = []; reqsOk = false; }
}
const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const addDays = (iso, n) => { const d = new Date(iso+"T12:00:00"); d.setDate(d.getDate()+Number(n||0)); return d.toISOString().slice(0,10); };
const fmtDate = iso => { if(!iso) return ""; const d = new Date(iso.length>10 ? iso : iso+"T12:00:00"); return d.toLocaleDateString(locOf(lang),{day:"numeric",month:"short",year:"numeric"}); };
const digits = s => String(s||"").replace(/\D/g,"");
const waNum = s => { const d = digits(s), P = (BIZ && BIZ.profile) || {}; return (P.calling_code && d.length === Number(P.local_digits)) ? P.calling_code + d : d; };
const taxPct = () => Number(BIZ && BIZ.profile.tax_pct) || 0;
const taxName = L => ((BIZ && BIZ.profile.tax_name) || {})[L] || "Tax";
const locOf = L => L === "en" ? "en-US" : "es";

function adminTabs(active){
  const n = reqs.filter(r=>r.status==="nueva").length;
  return `<div class="tabs"><a href="#/admin" class="${active==="reqs"?"on":""}">${t("tabReqs")}${n?` <span class="badge">${n}</span>`:""}</a>
    <a href="#/admin/trabajos" class="${active==="jobs"?"on":""}">${t("tabJobs")}</a>
    <a href="#/admin/negocio" class="${active==="biz"?"on":""}">${t("tabBiz")}</a></div>`;
}

function propTotals(p){
  const items = (p && p.items) || [];
  const line = i => (Number(i.qty)||0)*(Number(i.price)||0);
  const labor = items.filter(i=>i.type!=="mat").reduce((s,i)=>s+line(i),0);
  const mat = items.filter(i=>i.type==="mat").reduce((s,i)=>s+line(i),0);
  const sub = labor+mat, disc = Math.min(Number(p?.discount)||0, sub);
  const iva = p?.iva ? (sub-disc)*taxPct()/100 : 0;
  const total = sub-disc+iva;
  const deposit = total*(Number(p?.deposit_pct)||0)/100;
  return {labor, mat, sub, disc, iva, total, deposit, line};
}

/* ----- requests list ----- */
function renderReqs(){
  const by = s => reqs.filter(r=>r.status===s).length;
  const won = reqs.filter(r=>["propuesta_aceptada","trabajo_iniciado","trabajo_finalizado"].includes(r.status)).reduce((s,r)=>s+propTotals(r.proposal).total,0);
  $("#app").innerHTML = `<div class="wrap" style="padding-top:18px">
    <div class="toolbar" style="justify-content:space-between"><h2 style="margin:0">${t("reqs")}</h2>
      <div style="display:flex;gap:8px"><button class="btn ghost sm" id="out">${t("logout")}</button><button class="btn org sm" id="newReq">${t("newReq")}</button></div></div>
    ${adminTabs("reqs")}
    ${installBanner()}
    ${reqsOk ? "" : `<div class="empty" style="margin-bottom:12px;color:#C62828">${t("dbMissing")}</div>`}
    <div class="stats">
      <div class="stat"><small>${t("stNew")}</small><b>${by("nueva")}</b></div>
      <div class="stat"><small>${t("stSent")}</small><b>${by("propuesta_enviada")}</b></div>
      <div class="stat"><small>${t("stAccepted")}</small><b>${by("propuesta_aceptada")+by("trabajo_iniciado")+by("trabajo_finalizado")}</b></div>
      <div class="stat hl"><small>${t("stWon")}</small><b>${money(won)}</b></div>
    </div>
    <div class="toolbar"><select id="rf" style="flex:1"><option value="">${t("all")}</option>${REQ_ALL.map(s=>`<option value="${s}" ${reqFilter===s?"selected":""}>${t("r_"+s)}</option>`).join("")}</select></div>
    <div class="card" id="rlist"></div>
  </div><footer>${footerTxt()}</footer>`;
  bindInstall();
  $("#out").onclick = ()=>{ clearCode(); location.hash="#/"; };
  $("#newReq").onclick = ()=>{ editingReq = {id:"",source:"manual",status:"nueva",name:"",phone:"",what:"",when_text:"",depto:"",muni:"",details:"",proposal:null,job_id:null}; location.hash="#/admin/solicitud"; };
  $("#rf").onchange = e => { reqFilter = e.target.value; drawReqs(); };
  drawReqs();
}
function drawReqs(){
  const list = reqs.filter(r => !reqFilter || r.status===reqFilter);
  $("#rlist").innerHTML = list.length ? list.map(r=>{
    const tot = r.proposal ? propTotals(r.proposal).total : 0;
    return `<div class="job req" data-id="${r.id}">
      <div class="mid"><b>${esc(r.name||t("noName"))}</b>
        <small>${esc(r.what||"")}</small><br>
        <small>📍 ${esc([r.muni,r.depto].filter(Boolean).join(", ")||"—")}${r.when_text?" · 📅 "+esc(r.when_text):""}</small><br>
        <span class="pill rs-${r.status}">${t("r_"+r.status)}</span> <small>${fmtDate(r.created_at)}</small></div>
      <div class="rt">${tot?money(tot):""}${r.proposal?.number?`<small>${esc(r.proposal.number)}</small>`:""}</div></div>`;
  }).join("") : `<div class="empty" style="border:0">${t("noReqs")}</div>`;
  document.querySelectorAll(".req").forEach(el => el.onclick = () => {
    editingReq = JSON.parse(JSON.stringify(reqs.find(r=>r.id===el.dataset.id)));
    location.hash = "#/admin/solicitud";
  });
}

/* ----- request detail ----- */
function readReqForm(){
  const f = document.querySelector("form.rq"); if(!f) return editingReq;
  const r = {...editingReq};
  ["name","phone","what","when_text","depto","muni","details"].forEach(k => r[k] = f.elements[k].value);
  return r;
}
async function saveReq(r){
  const id = await orpc("save_request",{p:r});
  await loadReqs();
  editingReq = JSON.parse(JSON.stringify(reqs.find(x=>x.id===id) || {...r, id}));
  return editingReq;
}

function viewReq(){
  if(!code) return viewLogin();
  if(!editingReq){ location.hash="#/admin"; return; }
  const r = editingReq, st = r.status, hasProp = !!(r.proposal && r.proposal.items);
  const idx = REQ_FLOW.indexOf(st);
  const job = r.job_id ? jobs.find(j=>j.id===r.job_id) : null;
  const tot = hasProp ? propTotals(r.proposal) : null;
  const wa = r.phone ? `https://wa.me/${waNum(r.phone)}` : "";
  let actions = "";
  if (st==="nueva") actions = hasProp
    ? `<button class="btn ghost" data-go="prop">${t("editProp")}</button><button class="btn wa" data-share>${WA_ICON}${t("sharePdf")}</button><button class="btn pri" data-st="propuesta_enviada">${t("markSent")}</button>`
    : `<button class="btn org" data-go="prop">${t("createProp")}</button>`;
  if (st==="propuesta_enviada") actions = `<button class="btn ghost" data-go="prop">${t("editProp")}</button><button class="btn pri" data-st="propuesta_aceptada">${t("markAccepted")}</button>`;
  if (st==="propuesta_aceptada") actions = `<button class="btn pri" data-st="trabajo_iniciado">${t("markStarted")}</button>`;
  if (st==="trabajo_iniciado") actions = `<button class="btn pri" data-st="trabajo_finalizado">${t("markFinished")}</button>`;
  if (st==="trabajo_finalizado") actions = `<button class="btn org" data-go="job">${t("addPhotos")}</button>`;
  if (st==="descartada") actions = `<button class="btn ghost" data-st="nueva">${t("reopen")}</button>`;
  if (job && st!=="trabajo_finalizado") actions += `<button class="btn ghost" data-go="job">${t("openJob")}</button>`;
  if (hasProp && st!=="nueva") actions += `<button class="btn ghost" data-pdf>${t("savePdf")}</button>`;

  $("#app").innerHTML = `<div class="wrap">
  <a class="back" href="#/admin">${t("back")}</a>
  <h2 style="margin:4px 0 2px">${esc(r.name||t("noName"))}</h2>
  <div style="color:var(--muted);font-size:14px;margin-bottom:12px">${r.id?fmtDate(r.created_at)+" · ":""}${t(r.source==="web"?"fromWeb":"manual")}${r.job_ref?` · ${t("saw")}: "${esc(r.job_ref)}"`:""}</div>
  ${r.id ? `<div class="fs" style="margin-bottom:14px"><h3>${t("progress")}</h3>
    <ol class="flow">${REQ_FLOW.map((s,i)=>`<li class="${st==="descartada"?"":i<idx?"done":i===idx?"cur":""}">${t("r_"+s)}</li>`).join("")}</ol>
    <div class="next"><b>${t("nextStep")}:</b> ${t(st==="nueva"&&hasProp?"ns_nueva_has":"ns_"+st)}</div>
    ${tot?`<div class="propsum">${esc(r.proposal.number||"")} · <b>${money(tot.total)}</b></div>`:""}
    <div class="acts">${actions}</div></div>` : ""}
  <form class="jf rq" onsubmit="return false"><div class="fs"><h3>${t("reqInfo")}
      ${wa?`<span style="display:flex;gap:6px"><a class="btn wa sm" href="${wa}" target="_blank" rel="noopener">${WA_ICON}</a><a class="btn ghost sm" href="tel:${esc(r.phone)}">📞</a></span>`:""}</h3>
    <div class="row"><label>${t("rName")}<input name="name" value="${esc(r.name)}"></label>
      <label>${t("rPhone")}<input name="phone" type="tel" value="${esc(r.phone)}" ></label></div>
    <label style="margin-top:10px">${t("rWhat")}<input name="what" value="${esc(r.what)}"></label>
    <div class="row" style="margin-top:10px"><label>${t("rWhen")}<input name="when_text" value="${esc(r.when_text)}"></label>
      <label>${esc(t("rDepto"))}${regions().length ? `<select name="depto"><option value=""></option>${regions().map(d=>`<option ${r.depto===d?"selected":""}>${esc(d)}</option>`).join("")}</select>` : `<input name="depto" value="${esc(r.depto)}">`}</label></div>
    <label style="margin-top:10px">${esc(t("rMuni"))}<input name="muni" value="${esc(r.muni)}"></label>
    <label style="margin-top:10px">${t("rDetails")}<textarea name="details">${esc(r.details)}</textarea></label>
  </div>
  <div class="fs"><h3>${t("changeStatus")}</h3>
    <select id="stSel" style="width:100%;padding:10px;border:1px solid var(--line);border-radius:10px">${REQ_ALL.map(s=>`<option value="${s}" ${s===st?"selected":""}>${t("r_"+s)}</option>`).join("")}</select></div>
  <div class="actions"><button type="button" class="btn pri" id="saveReq" style="flex:1">${t("save")}</button>
    ${r.id?`<button type="button" class="btn danger" id="delReq">${t("del")}</button>`:""}</div>
  </form></div>`;

  $("#saveReq").onclick = async () => {
    try { const nr = readReqForm(); const sel = $("#stSel").value;
      if (sel !== nr.status && r.id) { editingReq = nr; await setReqStatus(sel); return; }
      nr.status = sel; await saveReq(nr); toast(t("saved")); viewReq();
    } catch(e){ toast(t("saveErr")); }
  };
  if ($("#delReq")) $("#delReq").onclick = async () => {
    if(!confirm(t("confirmDelReq"))) return;
    try { await orpc("delete_request",{p_id:r.id}); editingReq=null; location.hash="#/admin"; } catch(e){ toast(t("saveErr")); }
  };
  document.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { editingReq = readReqForm(); setReqStatus(b.dataset.st); });
  document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
    editingReq = readReqForm();
    if (b.dataset.go==="prop") location.hash = "#/admin/propuesta";
    else { editing = JSON.parse(JSON.stringify(jobs.find(j=>j.id===editingReq.job_id))); location.hash = "#/admin/job"; }
  });
  document.querySelectorAll("[data-pdf]").forEach(b => b.onclick = () => downloadPDF(editingReq));
  document.querySelectorAll("[data-share]").forEach(b => b.onclick = () => openPropShare(editingReq));
}

async function setReqStatus(ns){
  const r = editingReq;
  let created = false;
  try {
    if (ns==="propuesta_enviada" && !(r.proposal && r.proposal.items)) { toast(t("needProp")); return; }
    if (JOB_FOR[ns]) {
      let job = r.job_id ? jobs.find(j=>j.id===r.job_id) : null;
      if (!job) {
        const p = r.proposal || {}, T = propTotals(p);
        job = {...blankJob(),
          title: p.title || r.what || t("noName"), client: r.name||"", phone: r.phone||"",
          location: [r.muni, r.depto].filter(Boolean).join(", "), price: T.total || "",
          notes: p.scope || r.details || "", start_date: p.start_date || "",
          materials: (p.items||[]).filter(i=>i.type==="mat").map(i=>({name:i.desc, qty:[i.qty,i.unit].filter(Boolean).join(" "), cost:T.line(i)}))};
      } else job = {...job};
      job.status = JOB_FOR[ns];
      if (ns==="trabajo_iniciado" && !job.start_date) job.start_date = todayISO();
      if (ns==="trabajo_finalizado" && !job.end_date) job.end_date = todayISO();
      created = !r.job_id;
      r.job_id = await orpc("save_job",{p_job:job});
      await loadJobs();
    }
    r.status = ns;
    await saveReq(r);
    toast(t(created ? "jobCreated" : "statusSaved"));
    viewReq();
  } catch(e){ toast(t("saveErr")); }
}

/* ----- proposal editor ----- */
function defaultProposal(r){
  const d = todayISO();
  return { number:"", lang, date:d, valid_days:15,
    client_name:r.name||"", client_phone:r.phone||"", address:[r.muni,r.depto].filter(Boolean).join(", "),
    title:r.what||"", scope:r.details||"",
    items:[{type:"labor",desc:"",qty:1,unit:t("unitDef"),price:""}],
    discount:"", iva:false, start_date:"", duration_days:"",
    deposit_pct:50, pay_terms:t("defPay").replace("{d}",50),
    warranty:t("defWarranty"), includes:t("defIncl"), excludes:t("defExcl"), notes:t("defNotes") };
}
function viewProp(){
  if(!code) return viewLogin();
  if(!editingReq){ location.hash="#/admin"; return; }
  if(!editingReq.proposal || !editingReq.proposal.items) editingReq.proposal = defaultProposal(editingReq);
  const p = editingReq.proposal;
  const F = (k,lab,type="text",extra="") => `<label>${lab}<input name="${k}" type="${type}" value="${esc(p[k])}" ${extra}></label>`;
  const A = (k,lab,ph="") => `<label style="margin-top:10px">${lab}<textarea name="${k}" placeholder="${esc(ph)}">${esc(p[k])}</textarea></label>`;
  $("#app").innerHTML = `<div class="wrap">
  <a class="back" href="#/admin/solicitud">${t("back")}</a>
  <h2 style="margin:4px 0 12px">${t("propTitle")} <span style="color:var(--muted);font-size:16px">${esc(p.number||t("pAuto"))}</span></h2>
  <form class="jf pf" onsubmit="return false">
    <div class="fs"><h3>${t("pClient")}</h3>
      <div class="row">${F("client_name",t("rName"))}${F("client_phone",t("rPhone"),"tel")}</div>
      <div style="margin-top:10px">${F("address",t("pAddress"))}</div>
      <div class="row" style="margin-top:10px">${F("date",t("pDate"),"date")}${F("valid_days",t("pValid"),"number",'inputmode="numeric"')}
        <label>${t("pLang")}<select name="lang"><option value="es" ${p.lang!=="en"?"selected":""}>Español</option><option value="en" ${p.lang==="en"?"selected":""}>English</option></select></label></div>
    </div>
    <div class="fs"><h3>${t("pProject")}</h3>${F("title",t("pTitle"))}${A("scope",t("pScope"),t("pScopePh"))}</div>
    <div class="fs"><h3>${t("pItems")}</h3><div id="items"></div>
      <button type="button" class="btn ghost sm" id="addItem">${t("pAddItem")}</button>
      <div class="row" style="margin-top:12px">${F("discount",t("pDiscount"),"number",'step="0.01" inputmode="decimal"')}
        ${taxPct()?`<label class="switch" style="align-self:end;padding-bottom:10px"><input type="checkbox" name="iva" ${p.iva?"checked":""}> ${t("pIva")}</label>`:""}</div>
      <div class="totals" id="tots"></div></div>
    <div class="fs"><h3>${t("pTime")}</h3><div class="row">${F("start_date",t("pStart"),"date")}${F("duration_days",t("pDuration"),"number",'inputmode="numeric"')}</div></div>
    <div class="fs"><h3>${t("pPay")}</h3><div class="row">${F("deposit_pct",t("pDeposit"),"number",'inputmode="numeric"')}</div>
      ${A("pay_terms",t("pPayTerms"))}${A("warranty",t("pWarranty"))}</div>
    <div class="fs"><h3>${t("pIncl")} / ${t("pExcl")}</h3>${A("includes",t("pIncl"))}${A("excludes",t("pExcl"))}${A("notes",t("pNotes"))}</div>
    <div class="actions">
      <button type="button" class="btn pri" id="saveProp" style="flex:1">${t("save")}</button>
      <button type="button" class="btn ghost" id="pdfProp">PDF</button>
      <button type="button" class="btn wa" id="shareProp">${WA_ICON}${t("share")}</button>
    </div>
  </form></div>`;
  drawItems(); propCalc();
  const f = document.querySelector("form.pf");
  f.oninput = propCalc;
  f.elements.deposit_pct.addEventListener("input", e => {
    const ta = f.elements.pay_terms, prev = editingReq.proposal.deposit_pct;
    const tmpl = d => (I18N[f.elements.lang.value]||I18N.es).defPay.replace("{d}", d);
    if (ta.value === tmpl(prev)) ta.value = tmpl(e.target.value);
    editingReq.proposal.deposit_pct = e.target.value;
  });
  $("#addItem").onclick = () => { readProp(); editingReq.proposal.items.push({type:"mat",desc:"",qty:1,unit:"",price:""}); drawItems(); propCalc(); };
  $("#saveProp").onclick = () => saveProp(true);
  $("#pdfProp").onclick = async () => { if (await saveProp(false)) downloadPDF(editingReq); };
  $("#shareProp").onclick = async () => { if (await saveProp(false)) openPropShare(editingReq); };
}
function drawItems(){
  const p = editingReq.proposal;
  $("#items").innerHTML = p.items.map((i,n)=>`<div class="item" data-i="${n}">
    <select data-k="type"><option value="labor" ${i.type!=="mat"?"selected":""}>${t("tLabor")}</option><option value="mat" ${i.type==="mat"?"selected":""}>${t("tMat")}</option></select>
    <input data-k="desc" value="${esc(i.desc)}" placeholder="${t("pDesc")}">
    <input data-k="qty" type="number" step="any" inputmode="decimal" value="${esc(i.qty)}" placeholder="${t("pQty")}">
    <input data-k="unit" value="${esc(i.unit)}" placeholder="${t("pUnit")}">
    <input data-k="price" type="number" step="0.01" inputmode="decimal" value="${esc(i.price)}" placeholder="${t("pPrice")}">
    <span class="lt"></span><button type="button" data-rm="${n}">×</button></div>`).join("");
  document.querySelectorAll("#items [data-rm]").forEach(b => b.onclick = () => { readProp(); editingReq.proposal.items.splice(+b.dataset.rm,1); drawItems(); propCalc(); });
}
function readProp(){
  const f = document.querySelector("form.pf"); if(!f) return editingReq.proposal;
  const p = {...editingReq.proposal};
  ["client_name","client_phone","address","date","valid_days","title","scope","discount","start_date","duration_days","deposit_pct","pay_terms","warranty","includes","excludes","notes","lang"].forEach(k => p[k] = f.elements[k].value);
  p.iva = f.elements.iva ? f.elements.iva.checked : false;
  p.items = [...document.querySelectorAll("#items .item")].map(row => {
    const o = {}; row.querySelectorAll("[data-k]").forEach(el => o[el.dataset.k] = el.value); return o; });
  editingReq.proposal = p;
  return p;
}
function propCalc(){
  const p = readProp(), T = propTotals(p);
  document.querySelectorAll("#items .item").forEach((row,n) => row.querySelector(".lt").textContent = money(T.line(p.items[n])));
  $("#tots").innerHTML = `<div><span>${t("pLaborT")}</span><span>${money(T.labor)}</span></div><div><span>${t("pMatT")}</span><span>${money(T.mat)}</span></div>
    <div><span>${t("pSubtotal")}</span><span>${money(T.sub)}</span></div>${T.disc?`<div><span>${t("pDiscount")}</span><span>-${money(T.disc)}</span></div>`:""}
    ${p.iva?`<div><span>${esc(taxName(lang))} ${taxPct()}%</span><span>${money(T.iva)}</span></div>`:""}<div class="grand"><span>${t("pTotal")}</span><span>${money(T.total)}</span></div>
    ${T.deposit?`<div><span>${t("sumDeposit")} ${esc(p.deposit_pct)}%</span><span>${money(T.deposit)}</span></div>`:""}`;
}
async function saveProp(stay){
  readProp();
  const r = editingReq;
  if (!r.proposal.client_name && r.name) r.proposal.client_name = r.name;
  if (!r.name && r.proposal.client_name) r.name = r.proposal.client_name;
  if (!r.phone && r.proposal.client_phone) r.phone = r.proposal.client_phone;
  try { await saveReq(r); toast(t("propSaved")); if (stay) viewProp(); return true; }
  catch(e){ toast(t("saveErr")); return false; }
}

/* ----- sharing ----- */
function propSummary(r){
  const p = r.proposal, T = propTotals(p), L = I18N[p.lang==="en"?"en":"es"];
  const lines = [ L.sumHello.replace("{n}", (p.client_name||"").split(" ")[0] || "").replace("  "," ") + ":",
    `*${p.title || ""}*  (${p.number||""})`, "",
    `${L.pTotal}: *${money(T.total)}*` ];
  if (T.deposit) lines.push(`${L.sumDeposit} (${p.deposit_pct}%): ${money(T.deposit)}`);
  if (p.duration_days) lines.push(`${L.pDuration}: ${p.duration_days}`);
  if (p.date && p.valid_days) lines.push(`${L.sumValid}: ${new Date(addDays(p.date,p.valid_days)+"T12:00:00").toLocaleDateString(locOf(p.lang),{day:"numeric",month:"long",year:"numeric"})}`);
  lines.push("", [CFG.name, CFG.phoneLabel].filter(Boolean).join(" · "));
  return lines.join("\n");
}
function openPropShare(r){
  const m = document.createElement("div"); m.className="modal";
  const canFile = !!(navigator.canShare && navigator.canShare({files:[new File(["x"],"x.pdf",{type:"application/pdf"})]}));
  const phone = r.proposal.client_phone || r.phone;
  m.innerHTML = `<div class="sheet"><h3>${t("shareHow")}</h3>${canFile?`<p style="margin:0 0 8px;color:var(--muted);font-size:14px">${t("shareHowSub")}</p>`:""}
    <div class="sharebtns">
      ${canFile?`<button class="btn wa" id="psFile">${WA_ICON}${t("sharePdf")}</button>`:""}
      <a class="btn ${canFile?"ghost":"wa"}" id="psText" target="_blank" rel="noopener" href="${phone?`https://wa.me/${waNum(phone)}`:"https://wa.me/"}?text=${encodeURIComponent(propSummary(r))}">${canFile?"":WA_ICON}${t("sendSummary")}</a>
      <button class="btn ghost" id="psPdf">${t("savePdf")}</button>
      <button class="btn ghost" id="psX">${t("close")}</button></div></div>`;
  document.body.appendChild(m);
  const done = async () => { m.remove(); if (editingReq && editingReq.status==="nueva") { editingReq.status="propuesta_enviada"; try{ await saveReq(editingReq); toast(t("autoSent")); }catch(e){} if(location.hash==="#/admin/solicitud") viewReq(); } };
  if ($("#psFile")) $("#psFile").onclick = async () => {
    try { const bytes = await makePDF(r); const file = new File([bytes], pdfName(r), {type:"application/pdf"});
      await navigator.share({files:[file], text: propSummary(r)}); done(); } catch(e){ if (e && e.name!=="AbortError") toast(t("saveErr")); }
  };
  $("#psText").addEventListener("click", () => setTimeout(done, 300));
  $("#psPdf").onclick = () => { m.remove(); downloadPDF(r); };
  $("#psX").onclick = () => m.remove(); m.onclick = e => { if (e.target===m) m.remove(); };
}
const pdfName = r => `Propuesta-${(r.proposal.number||"borrador")}-${(r.proposal.client_name||"cliente").replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g,"_")}.pdf`;
async function downloadPDF(r){
  try { toast(t("makingPdf")); const bytes = await makePDF(r);
    const url = URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
    const a = document.createElement("a"); a.href = url; a.download = pdfName(r); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 60000);
  } catch(e){ console.error(e); toast(t("saveErr")); }
}

/* ----- PDF ----- */
function loadPdfLib(){
  if (window.PDFLib) return Promise.resolve();
  return loadPdfLib._p ||= new Promise((res,rej)=>{ const s=document.createElement("script"); s.src="pdf-lib.min.js"; s.onload=res; s.onerror=rej; document.head.appendChild(s); });
}
const PDFT = {
  es:{doc:"PROPUESTA", no:"No.", date:"Fecha", valid:"Válida hasta", to:"PREPARADA PARA", from:"DE", project:"PROYECTO", scope:"Alcance del trabajo",
      desc:"Descripción", qty:"Cant.", unit:"Unidad", price:"P. unitario", total:"Total", labor:"Mano de obra", mat:"Materiales",
      sub:"Subtotal", disc:"Descuento", iva:"IVA 13%", grand:"TOTAL", time:"Tiempo estimado", start:"Inicio estimado", dur:"Duración",
      days:"días hábiles", pay:"Forma de pago", dep:"Anticipo", bal:"Saldo al finalizar", war:"Garantía", incl:"Incluye", excl:"No incluye",
      notes:"Notas y condiciones", accept:"ACEPTACIÓN", acceptTx:"Al firmar, el cliente acepta esta propuesta, sus precios y condiciones.",
      sigC:"Firma del cliente", sigE:"Emerson Mendoza", sigDate:"Fecha", page:"Página", tbd:"Por confirmar", biz:"Remodelación de Casas"},
  en:{doc:"PROPOSAL", no:"No.", date:"Date", valid:"Valid until", to:"PREPARED FOR", from:"FROM", project:"PROJECT", scope:"Scope of work",
      desc:"Description", qty:"Qty", unit:"Unit", price:"Unit price", total:"Total", labor:"Labor", mat:"Materials",
      sub:"Subtotal", disc:"Discount", iva:"VAT 13%", grand:"TOTAL", time:"Estimated timing", start:"Estimated start", dur:"Duration",
      days:"work days", pay:"Payment terms", dep:"Deposit", bal:"Balance on completion", war:"Warranty", incl:"Includes", excl:"Not included",
      notes:"Notes & conditions", accept:"ACCEPTANCE", acceptTx:"By signing, the client accepts this proposal, its prices and terms.",
      sigC:"Client signature", sigE:"Emerson Mendoza", sigDate:"Date", page:"Page", tbd:"To be confirmed", biz:"Home Remodeling"}
};
async function makePDF(r){
  await loadPdfLib();
  const {PDFDocument, StandardFonts, rgb} = PDFLib;
  const p = r.proposal, T = propTotals(p), L = PDFT[p.lang==="en"?"en":"es"], loc = locOf(p.lang), pl = p.lang==="en"?"en":"es", biz = ((BIZ.profile.t||{})[pl]||{}).bizType || "";
  const c1 = hex2rgb(ensureDark((BIZ.profile.colors||{}).primary)).map(v=>v/255), c2 = hex2rgb((BIZ.profile.colors||{}).accent).map(v=>v/255);
  const NAVY = rgb(...c1), COPPER = rgb(...c2), INK = rgb(0.086,0.125,0.18), MUTED = rgb(0.36,0.4,0.47), LINE = rgb(0.88,0.9,0.94), SOFT = rgb(0.965,0.953,0.933);
  const doc = await PDFDocument.create();
  doc.setTitle(`${L.doc} ${p.number||""} – ${p.title||""}`); doc.setAuthor(CFG.name);
  const fR = await doc.embedFont(StandardFonts.Helvetica), fB = await doc.embedFont(StandardFonts.HelveticaBold);
  let logo = null;
  if (CFG.logo) { try { const buf = await (await fetch(CFG.logo)).arrayBuffer(); try { logo = await doc.embedPng(buf); } catch(e){ logo = await doc.embedJpg(buf); } } catch(e){ logo = null; } }
  const W = 612, H = 792, M = 48, CW = W - 2*M;
  const clean = s => String(s ?? "").replace(/²/g,"2").replace(/³/g,"3").replace(/\r/g,"").replace(/\t/g," ").replace(/[^\n\x20-\x7E\xA0-\xFF–—‘’“”•…€]/g,"");
  const fd = iso => iso ? new Date(iso+"T12:00:00").toLocaleDateString(loc,{day:"numeric",month:"long",year:"numeric"}) : "";
  let page, y, pages = [];
  const newPage = () => { page = doc.addPage([W,H]); pages.push(page); y = H - M; };
  const ensure = h => { if (y - h < M + 30) { newPage(); y -= 10; } };
  const text = (s, x, yy, o={}) => page.drawText(clean(s), {x, y:yy, size:o.size||10, font:o.bold?fB:fR, color:o.color||INK});
  const width = (s, size=10, bold=false) => (bold?fB:fR).widthOfTextAtSize(clean(s), size);
  const wrap = (s, size, maxW, bold=false) => {
    const out = []; clean(s).split("\n").forEach(par => {
      let line = ""; par.split(/ +/).forEach(w => { const tryL = line ? line+" "+w : w;
        if (width(tryL,size,bold) <= maxW) line = tryL; else { if (line) out.push(line); line = w; } });
      out.push(line); }); return out; };
  const para = (s, x, maxW, size=10, color=INK, lh=1.4) => { wrap(s,size,maxW).forEach(l => { ensure(size*lh); text(l, x, y, {size, color}); y -= size*lh; }); };
  const section = title => { ensure(40); y -= 8; text(title.toUpperCase(), M, y, {size:9, bold:true, color:COPPER}); y -= 6;
    page.drawLine({start:{x:M,y}, end:{x:W-M,y}, thickness:0.8, color:LINE}); y -= 14; };

  newPage();
  // header
  let lw = 210, lh = logo ? lw * logo.height / logo.width : 30;
  if (logo && lh > 64) { lh = 64; lw = lh * logo.width / logo.height; }
  if (logo) page.drawImage(logo, {x:M-6, y:y-lh+8, width:lw, height:lh});
  else text(CFG.name, M, y-18, {size:20, bold:true, color:NAVY});
  text(L.doc, W-M-width(L.doc,22,true), y-16, {size:22, bold:true, color:NAVY});
  const meta = [[L.no, p.number||"—"], [L.date, fd(p.date)], [L.valid, p.valid_days ? fd(addDays(p.date,p.valid_days)) : "—"]];
  let my = y - 34; meta.forEach(([k,v]) => { const s = `${k}: `; const vw = width(v,9.5,true);
    text(v, W-M-vw, my, {size:9.5, bold:true}); text(s, W-M-vw-width(s,9.5), my, {size:9.5, color:MUTED}); my -= 13; });
  y = Math.min(y-lh+4, my) - 8;
  page.drawRectangle({x:M, y, width:CW, height:2.2, color:COPPER}); y -= 22;

  // parties
  const colW = CW/2 - 10;
  text(L.to, M, y, {size:8.5, bold:true, color:MUTED}); text(L.from, M+CW/2+10, y, {size:8.5, bold:true, color:MUTED}); y -= 14;
  const left = [[p.client_name||"—", true], [p.client_phone, false], [p.address, false]].filter(a=>a[0]);
  const right = [[CFG.name, true], [biz, false], [CFG.phoneLabel ? CFG.phoneLabel + " (WhatsApp)" : "", false], [BIZ.profile.country_name || "", false]].filter(a => a[0]);
  let ly = y, ry = y;
  left.forEach(([s,b]) => wrap(s, b?11:10, colW, b).forEach(l => { text(l, M, ly, {size:b?11:10, bold:b}); ly -= 14; }));
  right.forEach(([s,b]) => { text(s, M+CW/2+10, ry, {size:b?11:10, bold:b}); ry -= 14; });
  y = Math.min(ly, ry) - 6;

  // project
  section(L.project);
  wrap(p.title||"—", 14, CW, true).forEach(l => { ensure(18); text(l, M, y, {size:14, bold:true, color:NAVY}); y -= 18; });
  if (p.scope) { y -= 2; text(L.scope, M, y, {size:9.5, bold:true, color:MUTED}); y -= 14; para(p.scope, M, CW); }

  // items table
  const cols = [{k:"desc",x:M+8,w:CW-8-250},{k:"qty",x:M+CW-242,w:44,r:true},{k:"unit",x:M+CW-190,w:60},{k:"price",x:M+CW-124,w:56,r:true},{k:"total",x:M+CW-60,w:52,r:true}];
  const head = () => { ensure(30); y -= 6; page.drawRectangle({x:M, y:y-6, width:CW, height:20, color:NAVY});
    cols.forEach(c => { const s = L[c.k]; text(s, c.r ? c.x+c.w-width(s,8.5,true) : c.x, y, {size:8.5, bold:true, color:rgb(1,1,1)}); }); y -= 22; };
  const groups = [[L.labor, p.items.filter(i=>i.type!=="mat" && (i.desc||Number(i.price)))], [L.mat, p.items.filter(i=>i.type==="mat" && (i.desc||Number(i.price)))]].filter(g=>g[1].length);
  if (groups.length) { y -= 6; head(); }
  groups.forEach(([gname, items]) => {
    ensure(20); text(gname, M+8, y, {size:9, bold:true, color:COPPER}); y -= 15;
    items.forEach((i, n) => {
      const dl = wrap(i.desc||"—", 9.5, cols[0].w-6); const hgt = dl.length*12 + 6;
      if (y - hgt < M + 30) { newPage(); head(); }
      if (n % 2 === 0) page.drawRectangle({x:M, y:y-hgt+9, width:CW, height:hgt, color:SOFT});
      dl.forEach((l,k) => text(l, cols[0].x, y-k*12, {size:9.5}));
      const vals = {qty:String(Number(i.qty)||0), unit:i.unit||"", price:money(i.price), total:money(T.line(i))};
      cols.slice(1).forEach(c => { const s = vals[c.k]; text(s, c.r ? c.x+c.w-width(s,9.5) : c.x, y, {size:9.5}); });
      y -= hgt;
    });
    y -= 4;
  });
  // totals
  const trow = (k, v, big=false) => { ensure(big?30:16);
    if (big) { page.drawRectangle({x:W-M-220, y:y-8, width:220, height:24, color:NAVY});
      text(k, W-M-210, y, {size:12, bold:true, color:rgb(1,1,1)}); text(v, W-M-10-width(v,13,true), y, {size:13, bold:true, color:rgb(1,1,1)}); y -= 30; }
    else { text(k, W-M-210, y, {size:10, color:MUTED}); text(v, W-M-10-width(v,10), y, {size:10}); y -= 16; } };
  y -= 4;
  if (T.labor && T.mat) { trow(L.labor, money(T.labor)); trow(L.mat, money(T.mat)); }
  trow(L.sub, money(T.sub)); if (T.disc) trow(L.disc, "-"+money(T.disc)); if (p.iva) trow(`${taxName(pl)} ${taxPct()}%`, money(T.iva));
  y -= 2; trow(L.grand, money(T.total), true);

  // timing & payment
  section(L.time);
  text(`${L.start}: `, M, y, {color:MUTED}); text(p.start_date ? fd(p.start_date) : L.tbd, M+width(`${L.start}: `), y, {bold:true});
  const ds = p.duration_days ? `${p.duration_days} ${L.days}` : L.tbd;
  text(`${L.dur}: `, M+CW/2, y, {color:MUTED}); text(ds, M+CW/2+width(`${L.dur}: `), y, {bold:true}); y -= 16;
  section(L.pay);
  if (T.deposit) { text(`${L.dep} (${Number(p.deposit_pct)||0}%): `, M, y, {color:MUTED}); text(money(T.deposit), M+width(`${L.dep} (${Number(p.deposit_pct)||0}%): `), y, {bold:true});
    text(`${L.bal}: `, M+CW/2, y, {color:MUTED}); text(money(T.total-T.deposit), M+CW/2+width(`${L.bal}: `), y, {bold:true}); y -= 16; }
  if (p.pay_terms) para(p.pay_terms, M, CW);
  if (p.warranty) { section(L.war); para(p.warranty, M, CW); }
  if (p.includes || p.excludes) {
    section(`${L.incl} / ${L.excl}`);
    if (p.includes) { ensure(50); text(L.incl+":", M, y, {bold:true, size:9.5, color:NAVY}); y -= 13; para(p.includes, M, CW, 9.5); y -= 4; }
    if (p.excludes) { ensure(50); text(L.excl+":", M, y, {bold:true, size:9.5, color:NAVY}); y -= 13; para(p.excludes, M, CW, 9.5); }
  }
  if (p.notes) { section(L.notes); para(p.notes, M, CW, 9.5, MUTED); }

  // acceptance
  ensure(110); section(L.accept); para(L.acceptTx, M, CW, 9.5, MUTED); y -= 34;
  [[M, L.sigC], [M+CW/2+10, CFG.name]].forEach(([x, lab]) => {
    page.drawLine({start:{x,y}, end:{x:x+colW,y}, thickness:0.8, color:INK});
    text(lab, x, y-13, {size:9, color:MUTED}); text(`${L.sigDate}: ____________`, x, y-27, {size:9, color:MUTED}); });

  // footer on every page
  pages.forEach((pg, n) => {
    pg.drawLine({start:{x:M,y:M-6}, end:{x:W-M,y:M-6}, thickness:0.6, color:LINE});
    const f1 = [CFG.name, biz, CFG.phoneLabel, BIZ.profile.country_name].filter(Boolean).join(" · "), f2 = `${L.page} ${n+1} / ${pages.length}`;
    pg.drawText(clean(f1), {x:M, y:M-20, size:8, font:fR, color:MUTED});
    pg.drawText(f2, {x:W-M-fR.widthOfTextAtSize(f2,8), y:M-20, size:8, font:fR, color:MUTED});
  });
  return await doc.save();
}
