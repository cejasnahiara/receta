  alert("Bienvenuti!  Gracias por visitar mí página. Aquí veremos la receta de la pizza más tradicional de Italia. Divertiti a cucinare!");

  function bienvenida() { alert("Creadora: Nahiara Cejas\nProyecto: Receta de pizza napolitana\nEstudiante de 6° año de secundaria\nPotrero Digital\nAño 2026")}

  function cambiarfondo1() { document.body.style.backgroundColor = "#0B2A4A";}

function cambiarfondo2() { document.body.style.backgroundColor = "#F5C37A";}

function oscuro() {
  const colorLetra = "#F0D354";
  const fondoPrincipal = "#121212";
  const fondoBloques = "#1e1e1e";

  document.body.style.setProperty("background-color", fondoPrincipal, "important");
  document.body.style.setProperty("color", colorLetra, "important");

  const bloques = document.querySelectorAll(
    "header, nav, main, aside, footer, section, div, h1, h2, h3, h4, ul, ol, .caligrafia, .card, .card-body, .grupo-aside, .ingredientes, .preparación, .pizza, .marcomapa, .apps"
  );
  bloques.forEach(function (el) {
    el.style.setProperty("background-color", fondoBloques, "important");
    el.style.setProperty("color", colorLetra, "important");
  });

  const textos = document.querySelectorAll(
    "h1, h2, h3, h4, h5, h6, p, a, span, li, label, button"
  );
  textos.forEach(function (texto) {
    texto.style.setProperty("color", colorLetra, "important");
  });
}

function claro() {
  // Las comillas vacías "" borran el color puesto por JS y devuelven el CSS original
  document.body.style.backgroundColor = "";
  document.body.style.color = "";

  const bloques = document.querySelectorAll(
    "header, nav, main, aside, footer, section, div, h1, h2, h3, h4, ul, ol, .caligrafia, .card, .card-body, .grupo-aside, .ingredientes, .preparación, .pizza, .marcomapa, .apps"
  );
  bloques.forEach(function (el) {
    el.style.backgroundColor = "";
    el.style.color = "";
  });

  const textos = document.querySelectorAll(
    "h1, h2, h3, h4, h5, h6, p, a, span, li, label, button"
  );
  textos.forEach(function (texto) {
    texto.style.color = "";
  });

  const botones = document.querySelectorAll("button, .btn-solid");
  botones.forEach(function (btn) {
    btn.style.backgroundColor = "";
    btn.style.color = "";
    btn.style.border = "";
  });
}
