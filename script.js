// Esta função exibe uma curiosidade e aplica o estilo de destaque.
function mostrarCuriosidade() {
  // Busca o parágrafo onde a curiosidade será apresentada.
  const paragrafo = document.getElementById("curiosidade");

  // Substitua esta frase por uma curiosidade verdadeira sobre você.
  paragrafo.innerText = " Eu amo ler os meus livros escutando musicas internacionais. Sou mais intensa do que pareço ser!";

  // Aplica a classe CSS que muda a aparência do texto.
  paragrafo.className = "destaque";
}

// Detecta o clique no botão e chama a função acima.
const botao = document.getElementById("botaoCuriosidade");
botao.addEventListener("click", mostrarCuriosidade);
