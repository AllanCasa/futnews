// Cole sua API KEY da NewsAPI aqui
const API_KEY = "SUA_API_KEY_AQUI";

let artigosCache = [];

async function carregarNoticias(categoria = "futebol") {
  const container = document.getElementById("news-container");
  container.innerHTML = "Carregando notícias...";

  let query = "futebol";
  if (categoria === "brasileirao") query = "Brasileirão futebol";
  if (categoria === "champions") query = "Champions League futebol";
  if (categoria === "copa") query = "Copa do Mundo futebol";

  try {
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=pt&apiKey=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();

    artigosCache = (data.articles || []).slice(0, 24);
    renderizar(artigosCache);
  } catch (e) {
    container.innerHTML = "Erro ao carregar notícias.";
  }
}

function renderizar(lista) {
  const container = document.getElementById("news-container");
  container.innerHTML = "";
  lista.forEach(noticia => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${noticia.urlToImage || 'https://via.placeholder.com/600x400?text=FutNews'}" alt="imagem">
      <div class="content">
        <h3>${noticia.title || ''}</h3>
        <p>${noticia.description || ''}</p>
        <a href="${noticia.url}" target="_blank" rel="noreferrer">Ler mais</a>
      </div>
    `;
    container.appendChild(card);
  });
}

document.addEventListener("input", (e) => {
  if (e.target && e.target.id === "search") {
    const q = e.target.value.toLowerCase();
    const filtrado = artigosCache.filter(a =>
      (a.title || "").toLowerCase().includes(q) ||
      (a.description || "").toLowerCase().includes(q)
    );
    renderizar(filtrado);
  }
});

// Tema escuro
function aplicarTema(theme){
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "toggle-theme") {
    const atual = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    aplicarTema(atual);
  }
});
const salvo = localStorage.getItem("theme");
if (salvo) aplicarTema(salvo);
