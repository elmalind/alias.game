// ─────────────────────────────────────────
//  SUBSTANTIIVIT (nouns)
// ─────────────────────────────────────────
const substantiivit = [
  "Kivi",
  "Polkupyörä",
  "Sänky",
  "Maapallo",
  "Ystävä",
  "Koira",
  "Turku",
  "Insinööri",
  "Tie",
  "Yö",
  "Kasvi",
  "Kaukosäädin",
  "Sormus",
  "Kirja",
  "Ruoka",
  "Lumiukko",
  "Tikkari",
  "Kuusi",
  "Muumitalo",
  "Sauna",
];

// ─────────────────────────────────────────
//  ADJEKTIIVIT (adjectives)
// ─────────────────────────────────────────
const adjektiivit = [
  "Hyvä",
  "Iloinen",
  "Rakastunut",
  "Pirteä",
  "Outo",
  "Kevyt",
  "Homeinen",
  "Ruskea",
  "Leijuva",
  "Hiljainen",
  "Yksinkertainen",
  "Hyppivä",
  "Pysähtynyt",
  "Kova",
  "Pitkä",
  "Sekava",
  "Jäinen",
  "Pimeä",
  "Tulinen",
  "Märkä",
];
// ─────────────────────────────────────────

let remainingS = [];
let remainingA = [];

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function animatePop(box) {
  box.classList.remove("pop");
  void box.offsetWidth;
  box.classList.add("pop");
}

let gameStarted = false;

function nextBoth() {
  const boxS = document.getElementById("word-box-s");
  const wordElS = document.getElementById("word-s");
  const boxA = document.getElementById("word-box-a");
  const wordElA = document.getElementById("word-a");

  if (!gameStarted) {
    remainingS = shuffle([...substantiivit]);
    remainingA = shuffle([...adjektiivit]);
    gameStarted = true;
  }

  wordElS.textContent = remainingS.length > 0 ? remainingS.pop() : "Valmis";
  wordElA.textContent = remainingA.length > 0 ? remainingA.pop() : "Valmis";

  animatePop(boxS);
  animatePop(boxA);
}

function newGame() {
  remainingS = shuffle([...substantiivit]);
  remainingA = shuffle([...adjektiivit]);
  gameStarted = true;

  document.getElementById("word-s").textContent = remainingS.pop();
  document.getElementById("word-a").textContent = remainingA.pop();

  animatePop(document.getElementById("word-box-s"));
  animatePop(document.getElementById("word-box-a"));
}
