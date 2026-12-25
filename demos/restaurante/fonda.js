// Fonda La Comadre: el menú, los horarios y la reserva salen de estos datos.
// Cada plato: castellano | catalán | inglés | alérgenos
const MENU = {
  1: { e: ["lentejas", "llenties", "lentils"], p: "14,50", a: ["Lentejas con chorizo|Llenties amb xoriço|Lentil stew with chorizo|S", "Ensalada de tomate y ventresca|Amanida de tomàquet i ventresca|Tomato and tuna belly salad|P", "Crema de calabaza|Crema de carbassa|Pumpkin soup|L"], b: ["Pollo al horno con patatas|Pollastre al forn amb patates|Roast chicken with potatoes|", "Sepia a la plancha|Sípia a la planxa|Grilled cuttlefish|M", "Tortilla de patatas con ensalada|Truita de patates amb amanida|Potato omelette with salad|H"] },
  2: { e: ["macarrones", "macarrons", "macaroni"], p: "14,50", a: ["Macarrones gratinados|Macarrons gratinats|Baked macaroni|GL", "Judía verde con patata|Mongeta tendra amb patata|Green beans with potato|", "Sopa de galets|Sopa de galets|Broth with pasta shells|GHA"], b: ["Albóndigas con sepia|Mandonguilles amb sípia|Meatballs with cuttlefish|GHM", "Lomo a la plancha con pimientos|Llom a la planxa amb pebrots|Grilled pork loin with peppers|", "Berenjena rellena|Albergínia farcida|Stuffed aubergine|L"] },
  3: { e: ["escudella", "escudella", "escudella stew"], p: "14,50", a: ["Escudella|Escudella|Catalan meat and vegetable broth|GHA", "Esqueixada de bacalao|Esqueixada de bacallà|Shredded salt cod salad|P", "Espinacas con pasas y piñones|Espinacs amb panses i pinyons|Spinach with raisins and pine nuts|F"], b: ["Carne de la escudella|Carn d’olla|Meats from the stew|GH", "Merluza a la romana|Lluç a la romana|Hake in batter|PGH", "Huevos fritos con patatas y jamón|Ous ferrats amb patates i pernil|Fried eggs, chips and ham|H"] },
  4: { e: ["paella", "paella", "paella"], p: "14,50", a: ["Paella|Paella|Paella|MCP", "Crema de verduras|Crema de verdures|Vegetable soup|LA", "Ensalada de la casa|Amanida de la casa|House salad|"], b: ["Butifarra con judías blancas|Botifarra amb mongetes|Catalan sausage with white beans|", "Calamares a la andaluza|Calamars a l’andalusa|Fried squid|MG", "Conejo al ajillo|Conill a l’allet|Rabbit with garlic|S"] },
  5: { e: ["bacalao", "bacallà", "cod"], p: "14,50", a: ["Garbanzos con espinacas|Cigrons amb espinacs|Chickpeas with spinach|", "Escalivada con anchoas|Escalivada amb anxoves|Roasted vegetables with anchovies|P", "Fideos a la cazuela|Fideus a la cassola|Noodle casserole|G"], b: ["Bacalao con sanfaina|Bacallà amb samfaina|Cod with samfaina|P", "Fricandó de ternera con setas|Fricandó de vedella amb bolets|Veal stew with mushrooms|GS", "Croquetas caseras con ensalada|Croquetes casolanes amb amanida|Home-made croquettes and salad|GLH"] },
  6: { e: ["canelones", "canelons", "cannelloni"], p: "19,00", a: ["Canelones de asado|Canelons de rostit|Roast meat cannelloni|GL", "Alcachofas a la brasa|Carxofes a la brasa|Chargrilled artichokes|", "Mejillones al vapor|Musclos al vapor|Steamed mussels|M"], b: ["Cordero al horno|Xai al forn|Roast lamb|", "Suquet de rape|Suquet de rap|Monkfish stew|PCF", "Entrecot a la brasa|Entrecot a la brasa|Chargrilled entrecôte|"] },
};
const TAPAS = ["Bravas|Braves|Patatas bravas|H|5,20", "Croquetas de jamón, cuatro|Croquetes de pernil, quatre|Ham croquettes, four|GLH|6,40", "Pincho de tortilla|Tapa de truita|Slice of potato omelette|H|3,20", "Boquerones en vinagre|Seitons en vinagre|Marinated anchovies|P|6,10", "Pan con tomate|Pa amb tomàquet|Bread with tomato|G|2,40", "Cap i pota con garbanzos|Cap i pota amb cigrons|Tripe with chickpeas||7,50", "Crema catalana|Crema catalana|Catalan custard|LH|4,30", "Vermut de la casa|Vermut de la casa|House vermouth|S|3,00"];
const ALERG = { G: ["gluten", "gluten", "gluten"], L: ["leche", "llet", "milk"], H: ["huevo", "ou", "egg"], P: ["pescado", "peix", "fish"], M: ["moluscos", "mol·luscs", "molluscs"], C: ["crustáceos", "crustacis", "crustaceans"], F: ["frutos secos", "fruita seca", "nuts"], A: ["apio", "api", "celery"], S: ["sulfitos", "sulfits", "sulphites"] };
// Horas de apertura y cierre por día (0 = domingo)
const HORAS = { 0: null, 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 23.5], 6: [12, 23.5] };
const FIESTAS = ["01-01", "01-06", "05-01", "12-25", "12-26"]; // mes-día en que no se abre

const DIAS = [["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]];
const T = {
  incluye: ["Primero, segundo, pan, bebida y postre o café.", "Primer, segon, pa, beguda i postres o cafè.", "Starter, main, bread, drink and dessert or coffee."],
  verMenu: ["Ver el menú", "Veure el menú", "See the menu"], reservar: ["Reservar mesa", "Reservar taula", "Book a table"],
  menuSemana: ["El menú de la semana", "El menú de la setmana", "This week’s menu"], primeros: ["De primero", "De primer", "To start"], segundos: ["De segundo", "De segon", "Main course"],
  postre: ["De postre", "De postres", "For dessert"], postres: ["crema catalana, flan de la casa, fruta del tiempo o mel i mató", "crema catalana, flam de la casa, fruita del temps o mel i mató", "Catalan custard, crème caramel, seasonal fruit or fresh cheese with honey"],
  alergenos: ["Alérgenos", "Al·lèrgens", "Allergens"], enLaBarra: ["En la barra", "A la barra", "At the bar"], barraTexto: ["Todo el día, también de pie.", "Tot el dia, també a peu dret.", "All day long, standing up too."],
  laCasa: ["La casa", "La casa", "The house"], casaTexto: ["Cocinamos lo que sabemos hacer: cuchara, horno y plancha. El menú se escribe por la mañana, cuando ya se ha ido al mercado. Si se acaba un plato, lo quitamos de aquí.", "Cuinem el que sabem fer: cullera, forn i planxa. El menú s’escriu al matí, quan ja s’ha anat a mercat. Si s’acaba un plat, el traiem d’aquí.", "We cook what we know: stews, roasts and the grill. The menu is written in the morning, after the market. When a dish runs out, we take it off this page."],
  casaTexto2: ["Dieciséis mesas dentro y ocho en la terraza. Los perros se quedan fuera, pero con agua.", "Setze taules a dins i vuit a la terrassa. Els gossos es queden fora, però amb aigua.", "Sixteen tables inside and eight on the terrace. Dogs stay outside, with water."],
  horario: ["Horario", "Horari", "Opening hours"], donde: ["Carrer del Pont, 12, tocando a la plaza. El metro, a dos minutos.", "Carrer del Pont, 12, tocant a la plaça. El metro, a dos minuts.", "Carrer del Pont, 12, by the square. Two minutes from the metro."],
  mesaTitulo: ["¿Cuántos sois?", "Quants sou?", "How many of you?"], personas: ["Personas", "Persones", "People"], dia: ["Día", "Dia", "Day"], hora: ["Hora", "Hora", "Time"], nombre: ["A nombre de", "A nom de", "Name"], enviar: ["Reservar por WhatsApp", "Reservar per WhatsApp", "Book on WhatsApp"],
  mesaNota: ["Se abre tu WhatsApp con el mensaje escrito. Para más de ocho, mejor llámanos.", "S’obre el teu WhatsApp amb el missatge escrit. Per a més de vuit, millor truca’ns.", "Your WhatsApp opens with the message ready. For more than eight, please call."],
  pie: ["En la web de verdad, el dueño cambiaría los platos desde el móvil, en una hoja de cálculo.", "A la web de debò, l’amo canviaria els plats des del mòbil, en un full de càlcul.", "On the real site, the owner would change the dishes from a phone, in a spreadsheet."], hecha: ["Web de ejemplo de Alejo Web Studio", "Web d’exemple d’Alejo Web Studio", "Sample website by Alejo Web Studio"],
  cerrado: ["cerrado", "tancat", "closed"],
};
const $ = (s) => document.querySelector(s);
const IDI = ["es", "ca", "en"];
let L = 0, elegido, personas = 2;

const ahora = new Date();
const clave = (d) => String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const horasDe = (d) => (FIESTAS.includes(clave(d)) ? null : HORAS[d.getDay()]);
const masDias = (n) => new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + n);
const reloj = (h) => Math.floor(h) + ":" + (h % 1 ? "30" : "00");
const proximo = (desde) => { for (let i = desde; i < 12; i++) { const d = masDias(i); if (horasDe(d)) return [i, d]; } };

function plato(txt) {
  const p = txt.split("|"), li = document.createElement("li");
  li.append(p[L]);
  if (p[3]) { const s = document.createElement("sup"); s.textContent = p[3]; s.title = [...p[3]].map((x) => ALERG[x][L]).join(", "); li.append(s); }
  return li;
}
function lista(titulo, platos) {
  const c = document.createElement("div"), h = document.createElement("h3"), u = document.createElement("ul");
  h.textContent = titulo; u.append(...platos.map(plato)); c.append(h, u); return c;
}
function pintaMenu() {
  const m = MENU[elegido], caja = $("#platos"), post = document.createElement("p"), b = document.createElement("b");
  post.className = "postre"; b.textContent = T.postre[L] + ": "; post.append(b, T.postres[L] + ". " + m.p + " €");
  caja.replaceChildren(lista(T.primeros[L], m.a), lista(T.segundos[L], m.b), post);
  caja.setAttribute("aria-labelledby", "d" + elegido);
  $("#dias").replaceChildren(...[1, 2, 3, 4, 5, 6].map((d) => {
    const t = document.createElement("button"), n = document.createElement("b"), s = document.createElement("span");
    t.type = "button"; t.id = "d" + d; t.setAttribute("role", "tab"); t.setAttribute("aria-selected", d === elegido); t.tabIndex = d === elegido ? 0 : -1;
    n.textContent = DIAS[L][d]; s.textContent = MENU[d].e[L]; t.append(n, s);
    t.onclick = () => { elegido = d; pintaMenu(); $("#d" + d).focus(); };
    t.onkeydown = (e) => { const v = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (v) { elegido = ((d - 1 + v + 6) % 6) + 1; pintaMenu(); $("#d" + elegido).focus(); } };
    return t;
  }));
}
function pintaPortada() {
  const hoy = horasDe(ahora), h = ahora.getHours() + ahora.getMinutes() / 60, abierto = hoy && h >= hoy[0] && h < hoy[1];
  const sirve = hoy && h < 16; // después de las cuatro ya se enseña el menú siguiente
  const [salto, dia] = sirve ? [0, ahora] : proximo(1), w = dia.getDay(), e = MENU[w].e[L], n = DIAS[L][w];
  const cuando = salto === 0 ? [`Hoy es ${n}: hay `, `Avui és ${n}: hi ha `, `It’s ${n}, so it’s `] : salto === 1 ? ["Mañana hay ", "Demà hi ha ", "Tomorrow: "] : [`El ${n} hay `, `${n[0].toUpperCase() + n.slice(1)} hi ha `, `On ${n}: `];
  const t = $("#titular"), em = document.createElement("em"); em.textContent = e; t.replaceChildren(cuando[L], em, ".");
  $("#precio").textContent = MENU[w].p + " €";
  if (!elegido) elegido = w;
  const [s2, d2] = hoy && h < hoy[0] ? [0, ahora] : proximo(1), hh = reloj(horasDe(d2)[0]), n2 = DIAS[L][d2.getDay()];
  const cierre = hoy && reloj(hoy[1]);
  $("#estado").className = "estado" + (abierto ? " abierto" : "");
  $("#estado").textContent = abierto ? [`Abierto ahora, hasta las ${cierre}`, `Obert ara, fins a les ${cierre}`, `Open now, until ${cierre}`][L]
    : (FIESTAS.includes(clave(ahora)) ? ["Hoy es fiesta y cerramos. ", "Avui és festa i tanquem. ", "Closed today for the holiday. "] : ["Cerrado ahora. ", "Ara és tancat. ", "Closed now. "])[L]
    + (s2 === 0 ? [`Abrimos hoy a las ${hh}`, `Obrim avui a les ${hh}`, `We open today at ${hh}`] : [`Abrimos el ${n2} a las ${hh}`, `Obrim ${n2} a les ${hh}`, `We open on ${n2} at ${hh}`])[L];
}
function pintaResto() {
  document.documentElement.lang = IDI[L];
  document.querySelectorAll("[data-t]").forEach((x) => { x.textContent = T[x.dataset.t][L]; });
  $("#leyenda").textContent = Object.entries(ALERG).map(([k, v]) => k + " " + v[L]).join(", ") + ".";
  $("#tapas").replaceChildren(...TAPAS.map((t) => { const li = plato(t), i = document.createElement("i"), b = document.createElement("b"); b.textContent = t.split("|")[4] + " €"; li.append(i, b); return li; }));
  $("#horas").replaceChildren(...[1, 2, 3, 4, 5, 6, 0].map((d) => {
    const tr = document.createElement("tr"), a = tr.insertCell(), b = tr.insertCell(); if (d === ahora.getDay()) tr.className = "es-hoy";
    a.textContent = DIAS[L][d]; b.textContent = HORAS[d] ? HORAS[d].map(reloj).join(" – ") : T.cerrado[L]; return tr;
  }));
  const sel = $("#dia"), antes = sel.value; sel.replaceChildren();
  for (let i = 0; i < 14; i++) { const d = masDias(i), h = horasDe(d); if (!h || (i === 0 && ahora.getHours() >= 15)) continue; sel.add(new Option(DIAS[L][d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1), i)); }
  if (antes) sel.value = antes;
  pintaHoras();
}
function pintaHoras() {
  const d = masDias(+$("#dia").value), s = $("#hora"), antes = s.value, noche = [5, 6].includes(d.getDay()); s.replaceChildren();
  ["13:00", "13:30", "14:00", "14:30", "15:00", ...(noche ? ["20:30", "21:00", "21:30", "22:00"] : [])].forEach((x) => s.add(new Option(x, x)));
  if (antes && [...s.options].some((o) => o.value === antes)) s.value = antes;
  enlace();
}
function enlace() {
  const d = $("#dia").selectedOptions[0]?.textContent, h = $("#hora").value, q = $("#nombre").value.trim();
  const m = [`Hola, quería una mesa para ${personas} el ${d} a las ${h}${q ? ", a nombre de " + q : ""}.`, `Hola, voldria una taula per a ${personas} ${d} a les ${h}${q ? ", a nom de " + q : ""}.`, `Hello, I’d like a table for ${personas} on ${d} at ${h}${q ? ", name: " + q : ""}.`][L];
  $("#enviar").href = "https://wa.me/?text=" + encodeURIComponent(m);
}
function pinta() { pintaPortada(); pintaMenu(); pintaResto(); }
document.querySelectorAll("[data-lang]").forEach((b) => { b.onclick = () => { L = IDI.indexOf(b.dataset.lang); document.querySelectorAll("[data-lang]").forEach((x) => x.setAttribute("aria-pressed", x === b)); pinta(); }; });
document.querySelectorAll("[data-paso]").forEach((b) => { b.onclick = () => { personas = Math.min(8, Math.max(1, personas + +b.dataset.paso)); $("#n").textContent = personas; enlace(); }; });
$("#dia").onchange = pintaHoras; $("#hora").onchange = enlace; $("#nombre").oninput = enlace;
pinta();
