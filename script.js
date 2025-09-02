const word = document.getElementById("word");
const text = document.getElementById("text");
const scoreElement = document.getElementById("score");
const timeElement = document.getElementById("time");
const endgameElement = document.getElementById("end-game-container");
const settingsButton = document.getElementById("settings-btn");
const settings = document.getElementById("settings");
const settingsForm = document.getElementById("settings-form");
const difficultySelect = document.getElementById("difficulty");

// List of words for game
const words = [
    "cu",
    "buceta",
    "pau",
    "pinto",
    "suspiro",
    "tenso",
    "avião",
    "bola",
    "tortas",
    "suco",
    "belicoso",
    "mau",
    "norte",
    "dependente",
    "guiar",
    "prata",
    "pomposo",
    "superficial",
    "marmelo",
    "oito",
    "fraco",
    "admitir",
    "arrastar",
    "amoroso",
    "rápido",
    "feliz",
    "sombrio",
    "forte",
    "inteligente",
    "livre",
    "som",
    "caminho",
    "luz",
    "sombra",
    "coração",
    "triste",
    "alegre",
    "silencioso",
    "barulhento",
    "doce",
    "amargo",
    "quente",
    "frio",
    "grande",
    "pequeno",
    "alto",
    "baixo",
    "pesado",
    "leve",
    "verde",
    "azul",
    "vermelho",
    "amarelo",
    "preto",
    "branco",
    "rosa",
    "laranja",
    "marrom",
    "cinza",
    "macio",
    "áspero",
    "suave",
    "duro",
    "veloz",
    "lento",
    "tranquilo",
    "nervoso",
    "fortaleza",
    "amizade",
    "amor",
    "ódio",
    "esperança",
    "desespero",
    "vento",
    "chuva",
    "neve",
    "sol",
    "lua",
    "estrela",
    "mar",
    "rio",
    "floresta",
    "montanha",
    "planície",
    "ilha",
    "cachoeira",
    "oceano",
    "deserto",
    "cidade",
    "vilarejo",
    "estrada",
    "ponte",
    "casa",
    "escola",
    "trabalho",
    "praça",
    "parque",
    "livro",
    "caneta",
    "mesa",
    "cadeira",
    "janela",
    "porta",
    "copo",
    "prato",
    "garrafa",
    "comida",
    "bebida"


];

let randomWord;
let score = 0;
let time = 10;
// let difficulty = "medium";
let difficulty =
  localStorage.getItem("difficulty") !== null
    ? localStorage.getItem("difficulty")
    : "medium";

const timeInterval = setInterval(updateTime, 1000);

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function addWordToDom() {
  randomWord = getRandomWord();
  word.innerText = randomWord;
}

function updateScore() {
  score++;
  scoreElement.innerText = score;
}

function updateTime() {
  time--;
  timeElement.innerText = time + "s";
  if (time === 0) {
    clearInterval(timeInterval);
    gameOver();
  }
}

function gameOver() {
  endgameElement.innerHTML = `
    <h1>Time ran out</h1>
    <p>Your final score is ${score}</p>
    <button onclick="history.go(0)">Play Again</button>
    `;
  endgameElement.style.display = "flex";
}

text.addEventListener("input", (e) => {
  const insertedText = e.target.value;
  if (insertedText === randomWord) {
    e.target.value = "";
    addWordToDom();
    updateScore();
    if (difficulty === "hard") time += 2;
    else if (difficulty === "medium") time += 3;
    else time += 5;
    updateTime();
  }
});

settingsButton.addEventListener("click", () =>
  settings.classList.toggle("hide")
);
settingsForm.addEventListener("change", (e) => {
  difficulty = e.target.value;
  localStorage.setItem("difficulty", difficulty);
});

// Init
difficultySelect.value = difficulty;
addWordToDom();
text.focus();
