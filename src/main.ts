import './styles.scss';
import { MemoryGame } from './game';
import { themes } from './themes';
import type { BoardSize, MemoryCard, Motif, Player, Screen, Settings, ThemeId } from './types';

const app = document.querySelector<HTMLElement>('#app')!;
const settings: Settings = { theme: 'code', firstPlayer: 'blue', size: 16 };
const chosen = { theme: false, player: false, size: false };
let screen: Screen = 'home';
let game: MemoryGame | null = null;
let turnTimer: number | undefined;
let endTimer: number | undefined;
const controller = `<svg viewBox="22 29 44 40" aria-hidden="true"><path d="M31.3751 65C29.3683 65 27.6541 64.2833 26.2326 62.85C24.8111 61.4167 24.0669 59.6833 24 57.65C24 57.35 24.0167 57.05 24.0502 56.75C24.0836 56.45 24.1338 56.15 24.2007 55.85L28.4151 39.05C28.8833 37.25 29.8366 35.7917 31.2748 34.675C32.713 33.5583 34.352 33 36.1916 33H55.7583C57.5979 33 59.2368 33.5583 60.675 34.675C62.1133 35.7917 63.0665 37.25 63.5348 39.05L67.7491 55.85C67.816 56.15 67.8746 56.4583 67.9247 56.775C67.9749 57.0917 68 57.4 68 57.7C68 59.7333 67.2725 61.4583 65.8176 62.875C64.3626 64.2917 62.615 65 60.5747 65C59.1699 65 57.8655 64.6333 56.6613 63.9C55.4572 63.1667 54.5542 62.1667 53.9521 60.9L52.5473 58C52.3801 57.6667 52.1292 57.4167 51.7948 57.25C51.4603 57.0833 51.1091 57 50.7412 57H41.2087C40.8407 57 40.4895 57.0833 40.1551 57.25C39.8206 57.4167 39.5697 57.6667 39.4025 58L37.9977 60.9C37.3957 62.1667 36.4926 63.1667 35.2885 63.9C34.0844 64.6333 32.7799 65 31.3751 65ZM31.5257 61C32.1612 61 32.7381 60.8333 33.2566 60.5C33.775 60.1667 34.168 59.7167 34.4356 59.15L35.8404 56.3C36.3421 55.2667 37.0779 54.4583 38.0479 53.875C39.0179 53.2917 40.0715 53 41.2087 53H50.7412C51.8784 53 52.932 53.3 53.9019 53.9C54.8719 54.5 55.6245 55.3 56.1596 56.3L57.5644 59.15C57.832 59.7167 58.225 60.1667 58.7434 60.5C59.2619 60.8333 59.8388 61 60.4743 61C61.4109 61 62.2136 60.6917 62.8826 60.075C63.5515 59.4583 63.9027 58.6833 63.9361 57.75C63.9361 57.7833 63.9027 57.4667 63.8358 56.8L59.6214 40.05C59.3873 39.15 58.919 38.4167 58.2166 37.85C57.5143 37.2833 56.6948 37 55.7583 37H36.1916C35.255 37 34.4272 37.2833 33.7081 37.85C32.989 38.4167 32.5291 39.15 32.3284 40.05L28.114 56.8C28.0471 57 28.0137 57.3 28.0137 57.7C28.0137 58.6333 28.3565 59.4167 29.0422 60.05C29.7279 60.6833 30.5557 61 31.5257 61ZM48.9852 47C49.5538 47 50.0304 46.8083 50.4151 46.425C50.7997 46.0417 50.992 45.5667 50.992 45C50.992 44.4333 50.7997 43.9583 50.4151 43.575C50.0304 43.1917 49.5538 43 48.9852 43C48.4166 43 47.9399 43.1917 47.5553 43.575C47.1707 43.9583 46.9783 44.4333 46.9783 45C46.9783 45.5667 47.1707 46.0417 47.5553 46.425C47.9399 46.8083 48.4166 47 48.9852 47ZM52.9989 43C53.5675 43 54.0441 42.8083 54.4287 42.425C54.8134 42.0417 55.0057 41.5667 55.0057 41C55.0057 40.4333 54.8134 39.9583 54.4287 39.575C54.0441 39.1917 53.5675 39 52.9989 39C52.4303 39 51.9536 39.1917 51.569 39.575C51.1843 39.9583 50.992 40.4333 50.992 41C50.992 41.5667 51.1843 42.0417 51.569 42.425C51.9536 42.8083 52.4303 43 52.9989 43ZM52.9989 51C53.5675 51 54.0441 50.8083 54.4287 50.425C54.8134 50.0417 55.0057 49.5667 55.0057 49C55.0057 48.4333 54.8134 47.9583 54.4287 47.575C54.0441 47.1917 53.5675 47 52.9989 47C52.4303 47 51.9536 47.1917 51.569 47.575C51.1843 47.9583 50.992 48.4333 50.992 49C50.992 49.5667 51.1843 50.0417 51.569 50.425C51.9536 50.8083 52.4303 51 52.9989 51ZM57.0125 47C57.5811 47 58.0578 46.8083 58.4424 46.425C58.8271 46.0417 59.0194 45.5667 59.0194 45C59.0194 44.4333 58.8271 43.9583 58.4424 43.575C58.0578 43.1917 57.5811 43 57.0125 43C56.4439 43 55.9673 43.1917 55.5827 43.575C55.198 43.9583 55.0057 44.4333 55.0057 45C55.0057 45.5667 55.198 46.0417 55.5827 46.425C55.9673 46.8083 56.4439 47 57.0125 47ZM38.951 50C39.3858 50 39.7453 49.8583 40.0296 49.575C40.3139 49.2917 40.4561 48.9333 40.4561 48.5V46.5H42.4629C42.8978 46.5 43.2573 46.3583 43.5416 46.075C43.8259 45.7917 43.9681 45.4333 43.9681 45C43.9681 44.5667 43.8259 44.2083 43.5416 43.925C43.2573 43.6417 42.8978 43.5 42.4629 43.5H40.4561V41.5C40.4561 41.0667 40.3139 40.7083 40.0296 40.425C39.7453 40.1417 39.3858 40 38.951 40C38.5162 40 38.1566 40.1417 37.8723 40.425C37.588 40.7083 37.4458 41.0667 37.4458 41.5V43.5H35.439C35.0042 43.5 34.6446 43.6417 34.3603 43.925C34.076 44.2083 33.9339 44.5667 33.9339 45C33.9339 45.4333 34.076 45.7917 34.3603 46.075C34.6446 46.3583 35.0042 46.5 35.439 46.5H37.4458V48.5C37.4458 48.9333 37.588 49.2917 37.8723 49.575C38.1566 49.8583 38.5162 50 38.951 50Z" fill="currentColor"/></svg>`;

/**
 * Returns markup for a card motif, using an image when configured.
 * @param motif - Trusted local motif configuration.
 * @returns The motif markup.
 */
function motifMarkup(motif: Motif): string {
  return motif.image ? `<img src="${motif.image}" alt="" />` : `<span aria-hidden="true">${motif.symbol}</span>`;
}

/**
 * Changes the active screen and applies the selected theme.
 * @param next - Screen to display.
 */
function navigate(next: Screen): void {
  screen = next;
  document.documentElement.dataset.theme = settings.theme;
  render();
  app.querySelector<HTMLElement>('h1')?.focus();
}

/** Renders the currently selected screen. */
function render(): void {
  switch (screen) {
    case 'home': app.innerHTML = homeMarkup(); break;
    case 'settings': app.innerHTML = settingsMarkup(); break;
    case 'game': app.innerHTML = gameMarkup(); break;
    case 'gameover': app.innerHTML = resultMarkup(true); break;
    case 'result': app.innerHTML = resultMarkup(false); break;
  }
}

/** @returns Markup for the welcome screen. */
function homeMarkup(): string {
  return `<section class="home screen"><img class="home-decoration" src="./assets/controller-background.svg" alt="" />
    <div class="hero"><p>It’s play time.</p><h1 tabindex="-1">Ready to play?</h1>
    <button class="primary play-button" data-action="settings"><span class="controller">${controller}</span>Play <span aria-hidden="true">→</span></button></div></section>`;
}

/**
 * Creates an accessible option button.
 * @param value - Option identifier.
 * @param label - Visible option label.
 * @param selected - Whether the option is active.
 * @param action - Selection action.
 * @returns The option button markup.
 */
function option(value: string, label: string, selected: boolean, action: string): string {
  return `<button class="option" data-action="${action}" data-value="${value}" aria-pressed="${selected}"><span class="radio-dot" aria-hidden="true"></span><span>${label}</span>${selected ? '<span class="selection-arrow" aria-hidden="true"></span>' : ''}</button>`;
}

/** @returns Markup for the settings screen. */
function settingsMarkup(): string {
  const theme = themes[settings.theme];
  const ready = chosen.theme && chosen.player && chosen.size;
  return `<section class="screen settings"><div class="settings-body"><h1 tabindex="-1">Settings</h1>
    <div class="settings-grid"><div class="settings-options">
    <fieldset><legend><img src="./assets/theme-icon.svg" alt=""/>Game themes</legend><div class="options">${Object.values(themes).map((item) => option(item.id, item.name, chosen.theme && item.id === settings.theme, 'theme')).join('')}</div></fieldset>
    <fieldset><legend><img src="./assets/player-icon.svg" alt=""/>Choose player</legend><div class="options">${option('blue', 'Blue', chosen.player && settings.firstPlayer === 'blue', 'player')}${option('orange', 'Orange', chosen.player && settings.firstPlayer === 'orange', 'player')}</div></fieldset>
    <fieldset><legend><img src="./assets/board-icon.svg" alt=""/>Board size</legend><div class="options">${([16, 24, 36] as BoardSize[]).map((size) => option(String(size), `${size} cards`, chosen.size && size === settings.size, 'size')).join('')}</div></fieldset></div>
    <div class="settings-right"><img class="theme-preview" src="./assets/${theme.id}/preview.svg" alt="${theme.name} preview"/>
    <div class="selection-summary" aria-live="polite"><span>${chosen.theme ? theme.name : 'Game theme'}</span><i aria-hidden="true"></i><span>${chosen.player ? (settings.firstPlayer === 'blue' ? 'Blue Player' : 'Orange Player') : 'Player'}</span><i aria-hidden="true"></i><span>${chosen.size ? `${settings.size} cards` : 'Board size'}</span><button class="primary start-button" data-action="start" ${ready ? '' : 'disabled'}><span aria-hidden="true">▣</span> Start</button></div></div></div></div></section>`;
}

/**
 * Returns the markup for a single memory card.
 * @param card - Card state.
 * @param index - Visible card position.
 * @returns The card button markup.
 */
function cardMarkup(card: MemoryCard, index: number): string {
  const backImage = themes[settings.theme].backImage;
  return `<button class="memory-card" data-card="${card.id}" aria-label="Card ${index + 1}"><span class="card-inner"><span class="card-face card-back" aria-hidden="true">${backImage ? `<img src="${backImage}" alt=""/>` : '<span>?</span>'}</span><span class="card-face card-front" aria-hidden="true">${motifMarkup(card.motif)}</span></span></button>`;
}

/** @returns The score and current-turn display. */
function scoreMarkup(): string {
  if (!game) return '';
  return `<div class="score blue"><span class="player-dot blue"></span><span>Blue</span><strong>${game.scores.blue}</strong></div><div class="current"><small>CURRENT PLAYER</small><span class="${game.currentPlayer}">${game.currentPlayer === 'blue' ? 'Blue' : 'Orange'}</span></div><div class="score orange"><span class="player-dot orange"></span><span>Orange</span><strong>${game.scores.orange}</strong></div>`;
}

/** @returns Markup for the game screen and exit confirmation. */
function gameMarkup(): string {
  if (!game) return '';
  const columns = settings.size === 36 ? 6 : 4;
  return `<section class="screen game"><header class="topline"><span class="wordmark">MEMORY<span>.</span></span><button class="outline" data-action="exit">Exit game ↗</button></header><h1 class="sr-only" tabindex="-1">Memory game</h1>
    <div class="scoreboard" id="scoreboard" aria-live="polite">${scoreMarkup()}</div>
    <div class="board" data-size="${settings.size}" style="--columns:${columns}">${game.cards.map(cardMarkup).join('')}</div>
    <p class="game-hint" id="game-hint" aria-live="polite">Choose a card to begin.</p>
    <dialog id="exit-dialog"><h2>Exit game?</h2><p>Your current progress will be lost.</p><div class="dialog-actions"><button class="outline" data-action="resume" autofocus>Keep playing</button><button class="primary" data-action="confirm-exit">Exit game</button></div></dialog></section>`;
}

/**
 * Updates card classes and accessible labels without rebuilding the board.
 * @param message - Status message shown to both players.
 */
function updateGame(message: string): void {
  if (!game) return;
  const board = app.querySelector<HTMLElement>('.board');
  game.cards.forEach((card, index) => {
    const button = board?.querySelector<HTMLButtonElement>(`[data-card="${card.id}"]`);
    if (!button) return;
    button.classList.toggle('flipped', card.revealed);
    button.classList.toggle('matched', card.matched);
    button.classList.toggle('owned-blue', card.owner === 'blue');
    button.classList.toggle('owned-orange', card.owner === 'orange');
    button.setAttribute('aria-disabled', String(card.revealed || game!.locked));
    button.setAttribute('aria-label', `Card ${index + 1}${card.revealed ? `: ${card.motif.name}${card.matched ? ', matched' : ''}` : ', hidden'}`);
  });
  const score = app.querySelector('#scoreboard');
  if (score) score.innerHTML = scoreMarkup();
  const hint = app.querySelector('#game-hint');
  if (hint) hint.textContent = message;
}

/** Cancels pending animations and starts a fresh game. */
function startGame(): void {
  if (!chosen.theme || !chosen.player || !chosen.size) return;
  clearTimers();
  game = new MemoryGame(settings, themes[settings.theme].motifs);
  navigate('game');
}

/** Cancels pending turn and game-over timeouts. */
function clearTimers(): void {
  window.clearTimeout(turnTimer);
  window.clearTimeout(endTimer);
}

/**
 * Processes a card click and handles delayed turn changes.
 * @param id - Unique card identifier.
 */
function flipCard(id: number): void {
  if (!game || screen !== 'game') return;
  const result = game.flip(id);
  if (result === 'ignored') return;
  if (result === 'first') updateGame('Find the matching card.');
  if (result === 'match') updateGame('A match! Play again.');
  if (result === 'miss') {
    updateGame('Not a match. Next player in a moment…');
    turnTimer = window.setTimeout(() => {
      game?.resolveMiss();
      if (screen === 'game') updateGame('Your turn. Choose a card.');
    }, 1000);
  }
  if (result === 'finished') {
    updateGame('All pairs found!');
    endTimer = window.setTimeout(() => {
      // Do not navigate behind an open exit dialog.
      if (app.querySelector<HTMLDialogElement>('dialog')?.open) return;
      showGameOver();
    }, 650);
  }
}

/** Shows the game-over screen and then the winner. */
function showGameOver(): void {
  if (screen !== 'game') return;
  navigate('gameover');
  endTimer = window.setTimeout(() => { if (screen === 'gameover') navigate('result'); }, 1300);
}

/**
 * Creates the game-over or final winner screen.
 * @param intermediate - Whether to show the short game-over screen.
 * @returns The result screen markup.
 */
function resultMarkup(intermediate: boolean): string {
  if (!game) return '';
  const winner = game.winner();
  const title = intermediate ? 'Game over' : winner === 'draw' ? 'It’s a draw!' : `${winner === 'blue' ? 'Blue' : 'Orange'} wins!`;
  return `<section class="screen result"><div class="wordmark">MEMORY<span>.</span></div><div class="result-content"><div class="trophy" aria-hidden="true">${intermediate ? '✦' : '🏆'}</div><div class="eyebrow">ALL PAIRS FOUND</div><h1 tabindex="-1" class="${intermediate ? '' : winner}">${title}</h1><div class="final-scores"><div class="score blue"><span>Blue</span><strong>${game.scores.blue}</strong></div><div class="score orange"><span>Orange</span><strong>${game.scores.orange}</strong></div></div>${intermediate ? '<button class="outline" data-action="result">Show result</button>' : '<button class="primary" data-action="settings">Home <span aria-hidden="true">↗</span></button>'}</div></section>`;
}

/** Returns to settings and discards the active game. */
function leaveGame(): void {
  clearTimers();
  game = null;
  navigate('settings');
}

/** Reopens the result transition if the last pair was found before a dialog. */
function resumeGame(): void {
  app.querySelector<HTMLDialogElement>('dialog')?.close();
  if (game?.cards.every((card) => card.matched)) {
    window.clearTimeout(endTimer);
    showGameOver();
  }
}

/**
 * Updates an option and restores keyboard focus after rendering.
 * @param button - Activated settings button.
 * @param action - Setting to update.
 */
function chooseSetting(button: HTMLButtonElement, action: string): void {
  const value = button.dataset.value;
  if (action === 'theme' && (value === 'code' || value === 'food')) settings.theme = value as ThemeId;
  if (action === 'player' && (value === 'blue' || value === 'orange')) settings.firstPlayer = value as Player;
  if (action === 'size' && (value === '16' || value === '24' || value === '36')) settings.size = Number(value) as BoardSize;
  if (action === 'theme' || action === 'player' || action === 'size') chosen[action] = true;
  document.documentElement.dataset.theme = settings.theme;
  render();
  app.querySelector<HTMLButtonElement>(`[data-action="${action}"][data-value="${value}"]`)?.focus();
}

/**
 * Handles application buttons through event delegation.
 * @param event - Mouse or keyboard-generated click event.
 */
function handleClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest<HTMLButtonElement>('button');
  if (!button) return;
  if (button.dataset.card !== undefined) { flipCard(Number(button.dataset.card)); return; }
  switch (button.dataset.action) {
    case 'home': clearTimers(); game = null; navigate('home'); break;
    case 'settings': leaveGame(); break;
    case 'theme': case 'player': case 'size': chooseSetting(button, button.dataset.action); break;
    case 'start': startGame(); break;
    case 'exit': app.querySelector<HTMLDialogElement>('dialog')?.showModal(); break;
    case 'resume': resumeGame(); break;
    case 'confirm-exit': leaveGame(); break;
    case 'result': window.clearTimeout(endTimer); navigate('result'); break;
  }
}

/**
 * Handles Escape on the exit dialog.
 * @param event - Native dialog cancel event.
 */
function handleCancel(event: Event): void {
  if (event.target instanceof HTMLDialogElement) { event.preventDefault(); resumeGame(); }
}

app.addEventListener('click', handleClick);
app.addEventListener('cancel', handleCancel, true);
navigate('home');
