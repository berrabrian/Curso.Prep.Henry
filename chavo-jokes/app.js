const jokes = [
  {
    setup: "¿Por qué el Chavo nunca llega tarde a la escuela?",
    punchline: "¡Porque vive a dos pasos del barril... aunque el barril esté en el patio!",
    reaction: "🛢️😂"
  },
  {
    setup: "¿Cómo le llamas a un niño que vive en un barril y nunca tiene hambre?",
    punchline: "¡Mentira! ¡El Chavo siempre tiene hambre! ¡Tortas de jamón, tortas de jamón!",
    reaction: "🥪😄"
  },
  {
    setup: "¿Qué le dijo el Chavo a la Chilindrina cuando lo regañó?",
    punchline: "¡Fue sin querer queriendo! ¡Y si no me creen, pregúntenle al barril!",
    reaction: "🧢😂"
  },
  {
    setup: "¿Por qué el Chavo es tan bueno en matemáticas?",
    punchline: "¡Porque siempre cuenta sus tortas: una... cero! ¡Se las comió el Quico!",
    reaction: "😭🤣"
  },
  {
    setup: "¿Cuál es el deporte favorito del Chavo del 8?",
    punchline: "¡El beisbol! ¡Pero solo cuando tiene con qué comprar el bate, jijo!",
    reaction: "⚾😄"
  },
  {
    setup: "¿Qué hace el Chavo cuando se aburre?",
    punchline: "¡Se mete al barril! ¡Y cuando sale ya se volvió a aburrir!",
    reaction: "🛢️😂"
  },
  {
    setup: "¿Por qué el Quico llora tanto?",
    punchline: "¡Porque el Chavo le rompió su juguete... sin querer queriendo, claro!",
    reaction: "😢🤣"
  },
  {
    setup: "¿Cómo sabe el Chavo que llegó el verano?",
    punchline: "¡Porque el Señor Barriga le cobra la renta del barril en bañador!",
    reaction: "🏖️😂"
  },
  {
    setup: "¿Qué estudia el Chavo del 8?",
    punchline: "¡La escuela! ¡Pero eso eso eso... también estudia dónde consigue tortas!",
    reaction: "📚🥪"
  },
  {
    setup: "¿Qué le dijo Doña Florinda al Chavo cuando lo cacheteó?",
    punchline: "¡Eso le pasa por meterse con mi Quico! ¡Y el Chavo ni siquiera sabía lo que había pasado!",
    reaction: "👋😭"
  },
  {
    setup: "¿Cuál es el postre favorito del Chavo?",
    punchline: "¡La torta de jamón... aunque sea de postre! ¡Tortas de jamón, tortas de jamón!",
    reaction: "🥪😍"
  },
  {
    setup: "¿Por qué el Chavo es tan popular en el vecindario?",
    punchline: "¡Porque es el único que vive pagando renta de un barril y todavía tiene amigos!",
    reaction: "🏘️😂"
  },
  {
    setup: "¿Qué dijo el Chavo cuando le preguntaron su dirección?",
    punchline: "¡El Barril Número 8... pero a veces me lo cambia el Señor Barriga!",
    reaction: "🛢️🤣"
  },
  {
    setup: "¿Por qué la Chilindrina siempre le gana al Chavo en los juegos?",
    punchline: "¡Porque el Chavo se distrae pensando en tortas de jamón! ¡Fue sin querer queriendo!",
    reaction: "🎮😄"
  },
  {
    setup: "¿Cómo se llama la película del Chavo cuando se pone serio?",
    punchline: "¡No lo sabía yo! ¡Ese es también el título de sus exámenes!",
    reaction: "📝😂"
  },
  {
    setup: "¿Qué pasa cuando el Chavo se queda sin torta?",
    punchline: "¡Se mete al barril y espera que alguien tenga compasión! ¡Y si no... llora!",
    reaction: "😢🥺"
  },
  {
    setup: "¿Cómo llama el Chavo cuando toca la puerta?",
    punchline: "¡Toc toc! ¡Y si no abren... toc toc toc! ¡Eso eso eso!",
    reaction: "🚪😂"
  },
  {
    setup: "¿Por qué el Don Ramón nunca tiene dinero?",
    punchline: "¡Porque lo gasta todo en excusas para no pagarle la renta al Señor Barriga!",
    reaction: "💸🤣"
  },
];

let currentIndex = -1;
let usedIndices = [];
let count = 0;

const setupEl    = document.getElementById('setup');
const punchlineEl = document.getElementById('punchline');
const reactionEl  = document.getElementById('reaction');
const btnSetup    = document.getElementById('btnSetup');
const btnPunchline = document.getElementById('btnPunchline');
const btnNext     = document.getElementById('btnNext');
const counterEl   = document.getElementById('counter');
const jokeCard    = document.getElementById('jokeCard');
const bubble      = document.getElementById('bubble');

const chavoSayings = [
  "¡Eso eso eso! 🛢️",
  "¡Fue sin querer queriendo! 🧢",
  "¡No lo sabía yo! 😮",
  "¡Tortas de jamón! 🥪",
  "¡Chusma, chusma! 👋",
  "¡Ay, ay, ay! 😭",
  "¡Me lleva el tren! 🚂",
];

function getNextJoke() {
  if (usedIndices.length === jokes.length) usedIndices = [];
  let idx;
  do { idx = Math.floor(Math.random() * jokes.length); }
  while (usedIndices.includes(idx));
  usedIndices.push(idx);
  return idx;
}

function showBubble(text) {
  bubble.textContent = text;
  bubble.classList.remove('hidden');
  clearTimeout(bubble._timer);
  bubble._timer = setTimeout(() => bubble.classList.add('hidden'), 2500);
}

function shakeCard() {
  jokeCard.classList.remove('shake');
  void jokeCard.offsetWidth;
  jokeCard.classList.add('shake');
}

btnSetup.addEventListener('click', () => {
  currentIndex = getNextJoke();
  const joke = jokes[currentIndex];

  setupEl.textContent = joke.setup;
  punchlineEl.classList.add('hidden');
  reactionEl.classList.add('hidden');
  punchlineEl.textContent = '';
  reactionEl.textContent  = '';

  btnSetup.classList.add('hidden');
  btnNext.classList.add('hidden');
  btnPunchline.classList.remove('hidden');

  shakeCard();
  showBubble(chavoSayings[Math.floor(Math.random() * chavoSayings.length)]);
});

btnPunchline.addEventListener('click', () => {
  const joke = jokes[currentIndex];
  punchlineEl.textContent = joke.punchline;
  reactionEl.textContent  = joke.reaction;

  punchlineEl.classList.remove('hidden');
  reactionEl.classList.remove('hidden');
  btnPunchline.classList.add('hidden');
  btnNext.classList.remove('hidden');

  count++;
  counterEl.textContent = count;
  showBubble("¡Ja ja ja! 😂");
});

btnNext.addEventListener('click', () => {
  btnNext.classList.add('hidden');
  btnSetup.classList.remove('hidden');

  setupEl.textContent = 'Presiona el botón para escuchar un chiste, ¡no se haga maje!';
  punchlineEl.classList.add('hidden');
  reactionEl.classList.add('hidden');

  showBubble(chavoSayings[Math.floor(Math.random() * chavoSayings.length)]);
});
