/* =========================================================
   EXPLORE TUNISIA – script.js
   1) DONNÉES  2) OUTILS  3) NAVIGATION  4) DESTINATIONS
   5) HÉBERGEMENTS  6) RÉSERVATION
   ========================================================= */

/* ---------- 1) DONNÉES (à compléter / vérifier par vous) ---------- */
const destinations = [
  {id:"djerba",name:"Djerba",cat:"Plages",gov:"Médenine",region:"Sud-Est",img:"images/djerba.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/Djerba_coast.jpg?width=900",alt:"Côte de l'île de Djerba, Tunisie",
   desc:"Île du sud-est tunisien aux plages de sable fin, aux villages blancs et à l'artisanat réputé. Une destination calme, idéale en famille ou en couple.",
   activities:["Baignade et plage","Kitesurf","Balade à vélo","Marché de Houmt Souk"],
   sites:["Houmt Souk","Synagogue de la Ghriba","Djerba Explore","Village de Guellala"],
   tips:"Meilleure période : avril–juin et septembre–octobre. Louer une voiture facilite les déplacements.",
   budget:"Estimation : 120–300 TND/jour/personne (à vérifier)"},
  {id:"mahdia",name:"Mahdia",cat:"Plages",gov:"Mahdia",region:"Centre-Est",img:"images/mahdia.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/Fuerte_Bordj_el_Kebir,_Mahdia,_T%C3%BAnez,_2016-09-03,_DD_34-36_HDR.jpg?width=900",alt:"Le fort Bordj el Kebir à Mahdia, Tunisie",
   desc:"Ville côtière historique au bord d'une presqu'île, avec une médina tranquille et de longues plages blanches.",
   activities:["Plage","Visite de la médina","Pêche","Promenade au port"],
   sites:["Skifa el Kahla","Cap Africa et phare","Cimetière marin","Grande Mosquée"],
   tips:"Plus calme que Hammamet : un bon choix pour se détendre.",
   budget:"Estimation : 90–220 TND/jour/personne (à vérifier)"},
  {id:"hammamet",name:"Hammamet",cat:"Plages",gov:"Nabeul",region:"Cap Bon",img:"images/hammamet.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/Hammamet-Sud_beach_R05.jpg?width=900",alt:"La plage de Hammamet-Sud, Tunisie",
   desc:"Station balnéaire emblématique du Cap Bon, entre médina, jasmin, golfs et grands hôtels.",
   activities:["Plage","Thalassothérapie","Golf","Sports nautiques"],
   sites:["Médina et Kasbah","Dar Sebastian","Carthage Land","Yasmine Hammamet"],
   tips:"Réservez tôt en juillet–août. Le centre se visite à pied.",
   budget:"Estimation : 110–350 TND/jour/personne (à vérifier)"},
  {id:"kelibia",name:"Kélibia",cat:"Plages",gov:"Nabeul",region:"Cap Bon",img:"images/kelibia.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/Le_phare_de_kelibia_2.jpg?width=900",alt:"Le phare de Kélibia, Tunisie",art:"images/art-kelibia.svg",
   desc:"Petite ville de pêcheurs au nord du Cap Bon, connue pour son fort et ses eaux claires.",
   activities:["Baignade","Plongée","Pêche","Randonnée côtière"],
   sites:["Fort de Kélibia","Plage Mansoura","Port de pêche","El Haouaria"],
   tips:"Eau souvent très claire : apportez masque et tuba.",
   budget:"Estimation : 80–200 TND/jour/personne (à vérifier)"},
  {id:"douz",name:"Douz",cat:"Désert",gov:"Kébili",region:"Sud-Ouest",img:"images/douz.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/Tunisia_Sahara.jpg?width=900",alt:"Dromadaires et voyageurs dans le Sahara tunisien",
   desc:"« Porte du Sahara », Douz offre dunes, palmeraies et traditions nomades.",
   activities:["Balade à dos de dromadaire","Quad","Nuit sous tente","Festival du Sahara (déc.)"],
   sites:["Grand Erg Oriental","Marché du jeudi","Musée du Sahara","Palmeraie"],
   tips:"Évitez l'été (très chaud). Prévoyez foulard, eau et crème solaire.",
   budget:"Estimation : 100–250 TND/jour/personne (à vérifier)"},
  {id:"ksar-ghilane",name:"Ksar Ghilane",cat:"Désert",gov:"Tataouine",region:"Sud",img:"images/ksar-ghilane.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/Castellum_Tisavar_(Ksar_Rhilane,_Ksar_Ghilane),_Tunisia.jpg?width=900",alt:"Le fort romain de Tisavar, près de l'oasis de Ksar Ghilane, Tunisie",art:"images/art-ksar-ghilane.svg",
   desc:"Oasis isolée au bord du Grand Erg, avec une source d'eau chaude naturelle au milieu des dunes.",
   activities:["Bain à la source chaude","Balade en dromadaire","Quad","Nuit en camp"],
   sites:["Source thermale","Ksar Ghilane (fort romain)","Dunes du Grand Erg"],
   tips:"Accès par piste : passez par une agence ou un 4×4 avec chauffeur.",
   budget:"Estimation : 120–280 TND/jour/personne (à vérifier)"},
  {id:"ain-draham",name:"Aïn Draham",cat:"Nature et montagne",gov:"Jendouba",region:"Nord-Ouest",img:"images/ain-draham.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B9%D9%8A%D9%86_%D8%AF%D8%B1%D8%A7%D9%87%D9%85_%D8%8C_%D8%AA%D9%88%D9%86%D8%B3.jpg?width=900",alt:"Aïn Draham, Tunisie",art:"images/art-ain-draham.svg",
   desc:"Village de montagne couvert de forêts de chênes-lièges, souvent surnommé la « Suisse tunisienne ».",
   activities:["Randonnée","Balades en forêt","Observation de la nature","Gastronomie locale"],
   sites:["Forêt de Aïn Draham","Hammam Bourguiba","Village de Béni M'Tir"],
   tips:"Il fait frais, voire froid en hiver : emportez des vêtements chauds.",
   budget:"Estimation : 70–180 TND/jour/personne (à vérifier)"},
  {id:"tabarka",name:"Tabarka",cat:"Nature et montagne",gov:"Jendouba",region:"Nord-Ouest",img:"images/tabarka.jpg",remote:"https://commons.wikimedia.org/wiki/Special:FilePath/TabarkaTunisia_Dec2014_16.JPG?width=900",alt:"Vue de Tabarka, Tunisie",
   desc:"Station du nord-ouest entre mer et forêt, connue pour ses aiguilles de roche, son fort génois et la plongée.",
   activities:["Plongée","Plage","Golf","Randonnée"],
   sites:["Fort génois","Les Aiguilles","Basilique","Festival de Jazz (été)"],
   tips:"Combinez plage et excursion à Aïn Draham (environ 25 km).",
   budget:"Estimation : 90–220 TND/jour/personne (à vérifier)"}
];

/* price : mettez un nombre (TND) UNIQUEMENT après l'avoir vérifié sur le site officiel.
   priceUnit : "par nuit", "par personne" ou "pour le séjour".  null = "Prix à confirmer". */
const accommodations = [
  {id:"hasdrubal",name:"Hasdrubal Thalassa & Spa Yasmine Hammamet",dest:"hammamet",type:"Hôtel",loc:"Yasmine Hammamet, Nabeul",img:"images/hasdrubal.jpg",
   equip:["À confirmer auprès de l'établissement"],services:["À confirmer"],price:null,priceUnit:"par nuit",maxPers:4,
   conditions:"Demande à confirmer par l'hôtel. Conditions d'annulation à demander."},
  {id:"radisson-djerba",name:"Radisson Blu Palace Resort & Thalasso, Djerba",dest:"djerba",type:"Hôtel",loc:"Zone touristique, Djerba",img:"images/radisson-djerba.jpg",
   equip:["À confirmer auprès de l'établissement"],services:["À confirmer"],price:null,priceUnit:"par nuit",maxPers:4,
   conditions:"Demande à confirmer par l'hôtel. Conditions d'annulation à demander."},
  {id:"sahara-douz",name:"Hôtel Sahara Douz",dest:"douz",type:"Hôtel",loc:"Douz, Kébili",img:"images/sahara-douz.jpg",
   equip:["À confirmer auprès de l'établissement"],services:["À confirmer"],price:null,priceUnit:"par nuit",maxPers:4,
   conditions:"Demande à confirmer par l'hôtel. Conditions d'annulation à demander."},
  {id:"mimosas",name:"Hôtel Les Mimosas",dest:"ain-draham",type:"Hôtel",loc:"Aïn Draham, Jendouba",img:"images/mimosas.jpg",
   equip:["À confirmer auprès de l'établissement"],services:["À confirmer"],price:null,priceUnit:"par nuit",maxPers:4,
   conditions:"Demande à confirmer par l'hôtel. Conditions d'annulation à demander."}
  /* Ajoutez ici vos maisons d'hôtes, gîtes, locations et campings vérifiés,
     en copiant le même modèle. */
];

/* ---------- 2) OUTILS ---------- */
/* Si un élément n'existe pas sur la page, on utilise un faux élément pour éviter les erreurs */
const ghost = document.createElement("div");
const $ = id => document.getElementById(id) || ghost;
const destName = id => (destinations.find(d => d.id === id) || {}).name || "";
const unique = arr => [...new Set(arr)];
function priceText(a){return a.price==null ? "Prix à confirmer" : `${a.price} TND ${a.priceUnit} (tarif à confirmer à la réservation)`;}
function nightsBetween(a,b){return Math.round((new Date(b)-new Date(a))/86400000);}
function fillSelect(sel, items, first){
  sel.innerHTML = first ? `<option value="">${first}</option>` : "";
  items.forEach(([v,t]) => sel.insertAdjacentHTML("beforeend", `<option value="${v}">${t}</option>`));
}
/* Image : <img> avec texte alternatif. Ordre : photo locale (images/), puis photo distante, puis image de remplacement clairement indiquée */
function imgHTML(o){
  const chain = [o.img]; if(o.remote) chain.push(o.remote);
  if(o.art) chain.push(o.art);
  const alt = o.alt || (o.loc ? `${o.name}, ${o.loc}` : `${o.name}, Tunisie`);
  return `<img src="${chain[0]}" alt="${alt}" loading="lazy" data-fallbacks="${chain.slice(1).join("|")}">`;
}
function onImgError(im){
  const next = (im.dataset.fallbacks || "").split("|").filter(Boolean);
  if(next.length){ im.dataset.fallbacks = next.slice(1).join("|"); im.src = next[0]; return; }
  if(im.classList.contains("hero-img")){ im.remove(); return; }
  const ph = document.createElement("div");
  ph.className = "ph"; ph.setAttribute("role","img"); ph.setAttribute("aria-label","Photo authentique à venir : " + im.alt);
  ph.innerHTML = `<span class="ph-name"></span><small>Photo authentique à venir</small>`;
  ph.querySelector(".ph-name").textContent = im.alt;
  im.replaceWith(ph);
}
/* Si une illustration est affichée, on l'indique clairement (ce n'est pas une photo) */
document.addEventListener("load", e => {
  const im = e.target;
  if(im instanceof HTMLImageElement && /art-[^/]*\.svg/.test(im.src)){
    const box = im.closest(".img"); if(box) box.classList.add("is-art");
    if(!im.alt.startsWith("Illustration")) im.alt = "Illustration (pas une photo) : " + im.alt;
  }
}, true);
document.addEventListener("error", e => { if(e.target instanceof HTMLImageElement) onImgError(e.target); }, true);

/* ---------- 3) NAVIGATION (chaque page = un fichier HTML) ---------- */
function setActiveNav(){
  const page = document.body.dataset.page;
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.dataset.page === page));
}
$("burger").addEventListener("click", () => $("menu").classList.toggle("open"));

/* ---------- 4) DESTINATIONS ---------- */
function destCard(d){
  return `<article class="card">
    <div class="img">${imgHTML(d)}</div>
    <div class="body"><span class="tag">${d.cat}</span><h3>${d.name}</h3>
      <p class="meta">${d.gov} · ${d.region}</p><p>${d.desc}</p>
      <div class="actions"><button class="btn small ghost" data-detail="${d.id}">Voir la fiche</button>
      <button class="btn small" data-acc="${d.id}">Voir les hébergements disponibles</button></div></div></article>`;
}
function renderDest(){
  const q = $("dSearch").value.toLowerCase(), c = $("dCat").value, r = $("dReg").value;
  const list = destinations.filter(d => (!c||d.cat===c) && (!r||d.region===r) && (d.name+d.gov+d.region).toLowerCase().includes(q));
  $("destGrid").innerHTML = list.map(destCard).join("");
  $("dCount").textContent = list.length ? `${list.length} destination(s)` : "Aucune destination ne correspond. Essayez d'autres filtres.";
}
function showDestDetail(id){
  const d = destinations.find(x => x.id===id);
  $("mBody").innerHTML = `<div class="img">${imgHTML(d)}</div><h3>${d.name}</h3>
    <p class="meta">${d.gov} · ${d.region} · ${d.cat}</p><p>${d.desc}</p>
    <h4>Activités</h4><p>${d.activities.join(", ")}</p>
    <h4>À visiter</h4><p>${d.sites.join(", ")}</p>
    <h4>Conseils pratiques</h4><p>${d.tips}</p>
    <h4>Budget indicatif</h4><p>${d.budget}</p>
    <p><button class="btn" data-acc="${d.id}">Voir les hébergements disponibles</button></p>`;
  $("modal").showModal();
}
function goAccommodations(destId){ location.href = "hebergements.html?dest=" + destId; }

/* ---------- 5) HÉBERGEMENTS ---------- */
function accCard(a){
  return `<article class="card noimg">
    <div class="body"><span class="tag">${a.type}</span><h3>${a.name}</h3>
      <p class="meta">${a.loc}</p><p class="price">${priceText(a)}</p>
      <div class="actions"><button class="btn small ghost" data-adetail="${a.id}">Voir les détails</button>
      <button class="btn small" data-book="${a.id}">Réserver</button></div></div></article>`;
}
function renderAcc(){
  const dest=$("hDest").value, type=$("hType").value, bud=parseFloat($("hBudget").value), pers=parseInt($("hPers").value)||1;
  const din=$("hIn").value, dout=$("hOut").value;
  if(din && dout && nightsBetween(din,dout)<=0){ $("hMsg").textContent="La date de départ doit être après la date d'arrivée."; $("accGrid").innerHTML=""; return; }
  const list = accommodations.filter(a => (!dest||a.dest===dest) && (!type||a.type===type) && a.maxPers>=pers &&
     (isNaN(bud) || a.price==null || a.price<=bud));
  $("hMsg").textContent = (list.length ? `${list.length} hébergement(s).` : "Aucun hébergement ne correspond. Modifiez vos filtres.") +
     " Les disponibilités ne sont pas affichées : l'établissement les confirme après votre demande." +
     (isNaN(bud) ? "" : " Les hébergements au prix à confirmer restent affichés.");
  $("accGrid").innerHTML = list.map(accCard).join("");
}
function showAccDetail(id){
  const a = accommodations.find(x => x.id===id);
  $("mBody").innerHTML = `<h3>${a.name}</h3>
    <p class="meta">${a.type} · ${a.loc}</p><p class="price">${priceText(a)}</p>
    <h4>Équipements</h4><p>${a.equip.join(", ")}</p>
    <h4>Services</h4><p>${a.services.join(", ")}</p>
    <h4>Conditions de réservation</h4><p>${a.conditions}</p>
    <p><button class="btn" data-book="${a.id}">Réserver</button></p>`;
  $("modal").showModal();
}

/* ---------- 6) RÉSERVATION ---------- */
function refreshAccSelect(){
  const list = accommodations.filter(a => a.dest === $("bDest").value);
  fillSelect($("bAcc"), list.map(a => [a.id, a.name]), list.length ? "Choisir un hébergement" : "Aucun hébergement pour cette destination");
}
function updateSummary(){
  const a = accommodations.find(x => x.id===$("bAcc").value);
  const din=$("bIn").value, dout=$("bOut").value, pers=parseInt($("bPers").value)||0;
  if(!a){ $("bSummary").textContent="Choisissez un hébergement pour voir le résumé."; return; }
  let html = `<strong>${a.name}</strong> – ${a.loc}<br>Tarif : ${priceText(a)}`;
  if(din && dout){
    const n = nightsBetween(din,dout);
    if(n>0){
      html += `<br>${n} nuit(s) pour ${pers} personne(s)`;
      html += a.price==null ? "<br>Prix total : à confirmer par l'établissement"
        : `<br>Prix total estimé : ${a.priceUnit==="par nuit" ? a.price*n : a.priceUnit==="par personne" ? a.price*pers*n : a.price} TND (estimation, non contractuelle)`;
    }
  }
  $("bSummary").innerHTML = html;
}
function prepareBooking(accId){ location.href = "reservation.html?acc=" + accId; }
$("bDest").addEventListener("change", () => { refreshAccSelect(); updateSummary(); });
["bAcc","bIn","bOut","bPers"].forEach(id => $(id).addEventListener("input", updateSummary));
$("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const a = accommodations.find(x => x.id===$("bAcc").value);
  const din=$("bIn").value, dout=$("bOut").value, pers=parseInt($("bPers").value);
  const today = new Date().toISOString().slice(0,10);
  let err = "";
  if(!$("bDest").value) err="Choisissez une destination.";
  else if(!a) err="Choisissez un hébergement.";
  else if(!din||!dout) err="Indiquez les dates d'arrivée et de départ.";
  else if(din<today) err="La date d'arrivée ne peut pas être dans le passé.";
  else if(nightsBetween(din,dout)<=0) err="La date de départ doit être après la date d'arrivée.";
  else if(!pers||pers<1) err="Indiquez au moins 1 personne.";
  else if(pers>a.maxPers) err=`Cet hébergement accepte au maximum ${a.maxPers} personnes (à confirmer).`;
  else if(!$("bName").value.trim()) err="Indiquez votre nom.";
  else if(!/^\S+@\S+\.\S+$/.test($("bMail").value)) err="Indiquez une adresse e-mail valide.";
  $("bErr").textContent = err;
  if(err) return;
  $("bOk").hidden = false;
  $("bOk").innerHTML = `<strong>Demande préparée – non confirmée.</strong><br>
    ${a.name}, du ${din} au ${dout} (${nightsBetween(din,dout)} nuit(s)), ${pers} personne(s).<br>
    Aucune disponibilité n'est garantie. L'établissement doit confirmer. 
    <em>Remarque : ce site de démonstration n'envoie pas encore la demande ; ajoutez un service d'e-mail ou un serveur pour l'envoyer.</em>`;
  $("bookForm").reset(); $("bSummary").textContent="";
});

/* ---------- Événements communs ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button"); if(!t) return;
  if(t.dataset.detail) showDestDetail(t.dataset.detail);
  if(t.dataset.acc) goAccommodations(t.dataset.acc);
  if(t.dataset.adetail) showAccDetail(t.dataset.adetail);
  if(t.dataset.book) prepareBooking(t.dataset.book);
});
$("mClose").addEventListener("click", () => $("modal").close());
$("heroSearch").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("heroQuery").value.trim().toLowerCase();
  const found = destinations.find(d => d.name.toLowerCase().includes(q));
  if(!q || !found){ $("heroMsg").textContent = "Aucune destination trouvée. Essayez : Djerba, Douz, Tabarka…"; return; }
  $("heroMsg").textContent=""; showDestDetail(found.id);
});
["dSearch","dCat","dReg"].forEach(id => $(id).addEventListener("input", renderDest));
["hDest","hType","hBudget","hPers","hIn","hOut"].forEach(id => $(id).addEventListener("input", renderAcc));

/* ---------- Démarrage ---------- */
fillSelect($("dCat"), unique(destinations.map(d=>d.cat)).map(v=>[v,v]), "Toutes");
fillSelect($("dReg"), unique(destinations.map(d=>d.region)).map(v=>[v,v]), "Toutes");
fillSelect($("hDest"), destinations.map(d=>[d.id,d.name]), "Toutes");
fillSelect($("hType"), unique(accommodations.map(a=>a.type)).map(v=>[v,v]), "Tous");
fillSelect($("bDest"), destinations.map(d=>[d.id,d.name]), "Choisir une destination");
refreshAccSelect(); updateSummary();
const page = document.body.dataset.page, params = new URLSearchParams(location.search);
setActiveNav();
if(page==="accueil"){
  $("popularGrid").innerHTML = ["djerba","douz","tabarka"].map(id => destCard(destinations.find(d=>d.id===id))).join("");
  $("recoGrid").innerHTML = accommodations.slice(0,3).map(accCard).join("");
}
if(page==="destinations") renderDest();
if(page==="hebergements"){ if(params.get("dest")) $("hDest").value = params.get("dest"); renderAcc(); }
if(page==="reservation"){
  const a = accommodations.find(x => x.id === params.get("acc"));
  if(a) $("bDest").value = a.dest;
  refreshAccSelect();
  if(a) $("bAcc").value = a.id;
  updateSummary();
}

/* Images déjà en erreur avant le chargement du script (ex. hero) */
document.querySelectorAll("img").forEach(im => { if(im.complete && im.naturalWidth === 0) onImgError(im); });

/* ---------- Animations : les éléments apparaissent en douceur au défilement ---------- */
document.documentElement.classList.add("js-ready");
const revealObserver = new IntersectionObserver(entries => entries.forEach(e => {
  if(e.isIntersecting){ e.target.classList.add("in"); revealObserver.unobserve(e.target); }
}), {threshold:0.12});
function revealAll(){
  document.querySelectorAll("main .card, main h2, main .filters, main .lead, main .notice").forEach((el,i) => {
    if(el.dataset.rv) return;
    el.dataset.rv = "1"; el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 90 + "ms";
    revealObserver.observe(el);
  });
}
revealAll();
new MutationObserver(revealAll).observe(document.querySelector("main"), {childList:true, subtree:true});

/* ---------- Diaporama du haut de l'accueil : une nouvelle photo toutes les 5 secondes ---------- */
if(document.body.dataset.page === "accueil"){
  let current = -1;
  const nextSlide = () => {
    const list = [...document.querySelectorAll(".hero-img")];   // les photos qui ne chargent pas sont retirées
    if(!list.length) return;
    current = (current + 1) % list.length;
    list.forEach((s, i) => s.classList.toggle("active", i === current));
    $("heroCaption").textContent = list[current].dataset.place || "";
  };
  nextSlide();
  setInterval(nextSlide, 5000);
}