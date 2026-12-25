const lobby = document.querySelector('#lobby');
const player = document.querySelector('#player');
const doors = document.querySelector('#doors');
const query = document.querySelector('#query');
const empty = document.querySelector('#empty');
const full = document.querySelector('#full');
let active = null;

function searchable(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function renderDoors() {
  const filter = searchable(query.value.trim());
  doors.replaceChildren();
  for (const game of games) {
    const label = 'Universo ' + game.universe;
    if (!searchable([label, game.title, game.subtitle].join(' ')).includes(filter)) continue;
    const card = document.querySelector('#door').content.firstElementChild.cloneNode(true);
    card.querySelector('img').src = game.cover;
    card.querySelector('.number').textContent = label;
    card.querySelector('strong').textContent = game.title;
    card.querySelector('.subtitle').textContent = game.subtitle;
    card.setAttribute('aria-label', 'Jogar ' + game.title + ' · ' + game.subtitle + ', ' + label);
    card.onclick = () => openGame(game, card);
    doors.append(card);
  }
  empty.hidden = doors.childElementCount > 0;
}

function openGame(game, card) {
  const url = new URL(game.url, location.href);
  const session = crypto.randomUUID?.() || String(Date.now());
  url.searchParams.set('session', session);
  url.searchParams.set('play', '1');
  const frame = document.createElement('iframe');
  frame.title = game.title + ' · ' + game.subtitle;
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-pointer-lock');
  frame.allow = 'fullscreen; autoplay; gamepad';
  frame.allowFullscreen = true;
  active = { game, card, frame, session, origin: url.origin };
  frame.src = url;
  document.querySelector('#screen').append(frame);
  lobby.hidden = true;
  player.hidden = false;
  frame.focus();
}

function closeGame() {
  if (!active) return;
  const { frame, card } = active;
  active = null;
  frame.remove();
  if (document.fullscreenElement === player) document.exitFullscreen().catch(() => {});
  delete player.dataset.state;
  player.hidden = true;
  lobby.hidden = false;
  card.focus();
}

query.oninput = renderDoors;
document.querySelector('#clear').onclick = () => {
  query.value = '';
  renderDoors();
  query.focus();
};
document.querySelector('#back').onclick = closeGame;
full.hidden = !document.fullscreenEnabled;
full.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await player.requestFullscreen();
  } catch { full.hidden = true; }
};
document.onfullscreenchange = () => {
  full.textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia';
};

addEventListener('message', event => {
  const message = event.data;
  if (!active || event.source !== active.frame.contentWindow || event.origin !== active.origin ||
      !message || message.session !== active.session || message.gameId !== active.game.id ||
      message.version !== active.game.version) return;
  if (message.type === 'PORTAL_EXIT_REQUEST') closeGame();
  else if (['GAME_READY', 'GAME_STARTED', 'GAME_OVER', 'GAME_PAUSED', 'GAME_RESUMED'].includes(message.type)) {
    player.dataset.state = message.type;
  }
});

addEventListener('keydown', event => {
  if (!event.key.startsWith('Arrow')) return;
  if (event.target === query && event.key !== 'ArrowDown') return;
  const buttons = [...document.querySelectorAll(active ? '#player button:not([hidden])' : '.door')];
  if (!buttons.length) return;
  event.preventDefault();
  const delta = ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 1;
  const index = buttons.indexOf(document.activeElement);
  buttons[index < 0 ? 0 : (index + delta + buttons.length) % buttons.length].focus();
});
renderDoors();

