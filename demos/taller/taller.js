// Ruedamaestra: lo que explica la rueda, los síntomas y los precios orientativos.
const $ = (s) => document.querySelector(s);
const wa = (t) => "https://wa.me/?text=" + encodeURIComponent(t);

// 1. Leer la rueda. "g" es cuánto gira para que esa parte quede arriba.
const CODIGO = {
  ancho: ["195", "Ancho del neumático en milímetros.", -9],
  perfil: ["65", "Altura del flanco: el 65 % del ancho. Cuanto más bajo, más deportivo y más duro.", -21],
  llanta: ["R15", "Va en una llanta de 15 pulgadas. La R es de radial, como casi todos.", -34],
  carga: ["91", "Aguanta 615 kilos por rueda. No montes uno con un número más bajo.", -47],
  vel: ["V", "Velocidad máxima: 240 km/h. La H llega a 210 y la T, a 190.", -54],
  dot: ["DOT 2324", "Se fabricó en la semana 23 de 2024. A partir de diez años, cámbialo aunque tenga dibujo.", -10],
};
let base = -34;
function lee(k) {
  const [n, t, g] = CODIGO[k];
  document.querySelectorAll(".codigo button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === k));
  document.querySelectorAll("#neumatico tspan").forEach((x) => x.classList.toggle("on", x.dataset.k === k));
  const b = document.createElement("b"); b.textContent = n + ". "; $("#explica").replaceChildren(b, t);
  base = g; gira();
}
const gira = () => $("#gira").style.setProperty("--g", matchMedia("(prefers-reduced-motion:reduce)").matches ? base : base - scrollY * 0.05);
document.querySelectorAll(".codigo button").forEach((b) => { b.onclick = () => lee(b.dataset.k); });
addEventListener("scroll", () => requestAnimationFrame(gira), { passive: true });

// 2. Precio de un neumático según la medida
const LLANTA = { 14: 48, 15: 56, 16: 68, 17: 84, 18: 104 };
function rueda() {
  const a = +$("#ancho").value, p = +$("#perfil").value, r = +$("#llanta").value;
  const precio = Math.round(LLANTA[r] + (a - 185) * 0.3 + (p < 50 ? 9 : 0));
  $("#precio-rueda").textContent = "desde " + precio + " €";
  $("#pide-rueda").href = wa(`Hola, llevo ruedas ${a}/${p} R${r}. ¿Tenéis? ¿Qué día podría ir?`);
}
["ancho", "perfil", "llanta"].forEach((i) => { $("#" + i).onchange = rueda; });

// 3. Síntomas: [lo que dice el cliente, causa, ¿sigo?, detalle, tiempo, qué hacemos, precio]
const SINTOMAS = [
  ["Chirría al frenar", "Pastillas gastadas. El chirrido es el aviso que llevan de fábrica.", "ojo", "Unos días, sin apurar", "1 h 30", "Medimos pastillas y discos y te mandamos la foto.", "desde 89 €"],
  ["Vibra el volante", "Una rueda mal equilibrada o un disco deformado.", "ojo", "Sí, sin correr", "30 min", "Equilibramos las dos ruedas de delante. Si es el disco, te avisamos.", "desde 24 €"],
  ["Se va hacia un lado", "Presión desigual o la dirección desalineada, casi siempre por un bordillo.", "si", "Sí, pero se come la rueda", "45 min", "Presiones, revisión y alineado.", "desde 49 €"],
  ["No arranca, solo hace clac", "La batería. Si las luces van fuertes, puede ser el motor de arranque.", "no", "No va a poder", "20 min", "Probamos la batería. Si está bien, no te la cambiamos.", "desde 95 €"],
  ["Se ha encendido el testigo del motor", "Un sensor o la mezcla. Hay que leer el código para saberlo.", "ojo", "Si es fijo, sí. Si parpadea, para", "30 min", "Leemos los códigos y te explicamos qué significan.", "39 €"],
  ["Hay una mancha en el suelo", "Negra, aceite. Rosa o verde, refrigerante. Si es agua, suele ser el aire acondicionado.", "ojo", "Mira antes los niveles", "30 min", "Lo subimos al elevador y buscamos por dónde pierde.", "0 € si se arregla aquí"],
  ["Suena como un tractor", "El escape: un agujero o un silencioso suelto.", "si", "Sí, pero no pasa la ITV", "1 h", "Soldar si se puede. Cambiar solo el tramo malo.", "desde 60 €"],
  ["Echa humo blanco y huele dulce", "Puede entrar refrigerante al motor: junta de culata.", "no", "No, páralo", "1 día o más", "Prueba de presión antes de abrir nada.", "revisión 39 €"],
];
const SELLO = { si: "Puede circular", ojo: "Con cuidado", no: "No lo muevas" };
function sintoma(i) {
  const [dice, causa, nivel, sigue, tiempo, hace, precio] = SINTOMAS[i];
  document.querySelectorAll("#lista button").forEach((b, j) => { b.setAttribute("aria-checked", j === i); b.tabIndex = j === i ? 0 : -1; });
  $("#o-num").textContent = "Nº 00" + (412 + i * 7);
  $("#o-dice").textContent = "«" + dice + "»"; $("#o-causa").textContent = causa; $("#o-sigue").textContent = sigue;
  $("#o-tiempo").textContent = tiempo; $("#o-hace").textContent = hace; $("#o-precio").textContent = precio;
  $("#o-sello").className = "sello " + nivel; $("#o-sello").textContent = SELLO[nivel];
  $("#o-enviar").href = wa(`Hola, mi coche: ${dice[0].toLowerCase() + dice.slice(1)}. ¿Cuándo lo podéis mirar?`);
}
SINTOMAS.forEach((s, i) => {
  const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "radio"); b.textContent = s[0];
  b.onclick = () => sintoma(i);
  b.onkeydown = (e) => { const v = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (v) { e.preventDefault(); const n = (i + v + SINTOMAS.length) % SINTOMAS.length; sintoma(n); $("#lista").children[n].focus(); } };
  $("#lista").append(b);
});
lee("llanta"); rueda(); sintoma(0);
