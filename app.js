const files = [
  {
    name: "Camaleão",
    category: "Decoração",
    size: "1.25 MB",
    time: "40 min",
    path: "modelos/kogi3d_chameleon_standalone_PLA_40m21s.gcode",
    image: "assets/camaleao.png"
  },
  {
    name: "Cubo de calibração",
    category: "Teste",
    size: "1 KB",
    time: "~8 min",
    path: "examples/cubo-calibracao.gcode",
    icon: "⬡"
  },
  {
    name: "Benchy de exemplo",
    category: "Teste",
    size: "1 KB",
    time: "~35 min",
    path: "examples/benchy-exemplo.gcode",
    icon: "▱"
  },
  {
    name: "Apoio para celular",
    category: "Utilidade",
    size: "1 KB",
    time: "~1 h",
    path: "examples/apoio-celular.gcode",
    icon: "▭"
  },
  {
    name: "Vaso geométrico",
    category: "Decoração",
    size: "1 KB",
    time: "~2 h",
    path: "examples/vaso-geometrico.gcode",
    icon: "◇"
  }
];

const grid = document.querySelector("#file-grid");
const search = document.querySelector("#search");
const filters = document.querySelector("#filters");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
let activeCategory = "Todos";

function render() {
  const term = search.value.trim().toLowerCase();
  const visible = files.filter(file =>
    (activeCategory === "Todos" || file.category === activeCategory) &&
    file.name.toLowerCase().includes(term)
  );

  grid.innerHTML = visible.map(file => `
    <article class="card">
      <div class="preview ${file.image ? "has-image" : ""}" aria-hidden="${file.image ? "true" : "false"}">
        ${file.image ? `<img src="${file.image}" alt="">` : file.icon}
      </div>
      <div class="card-body">
        <div class="card-category">${file.category}</div>
        <h3>${file.name}</h3>
        <div class="meta"><span>${file.size}</span><span>${file.time}</span></div>
        <a class="download" href="${file.path}" download>Baixar G-code</a>
      </div>
    </article>
  `).join("");

  count.textContent = `${visible.length} ${visible.length === 1 ? "arquivo" : "arquivos"}`;
  empty.hidden = visible.length !== 0;
}

search.addEventListener("input", render);

filters.addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.category;
  render();
});

render();
