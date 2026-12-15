import './styles.scss';
import { MemoryGame } from './game';
import { themes } from './themes';
import type { BoardSize, MemoryCard, Motif, Screen, Settings } from './types';

const app = document.querySelector<HTMLElement>('#app')!;
const settings: Settings = { theme: 'code', firstPlayer: 'blue', size: 16 };
const chosen = { theme: false, player: false, size: false };
let screen: Screen = 'home';
let game: MemoryGame | null = null;
let turnTimer: number | undefined;
let endTimer: number | undefined;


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
    <button class="primary play-button" data-action="settings"><span class="controller"><img src="./assets/controller-play.svg" alt="" /></span>Play <span aria-hidden="true">→</span></button></div></section>`;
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
  const playerName = game.currentPlayer === 'blue' ? 'Blue' : 'Orange';

  return `
    <div class="points">
      <span class="score blue"><span class="player-symbol" aria-hidden="true"></span> Blue <strong>${game.scores.blue}</strong></span>
      <span class="score orange"><span class="player-symbol" aria-hidden="true"></span> Orange <strong>${game.scores.orange}</strong></span>
    </div>
    <div class="current">
      <span>Current player:</span>
      <strong class="${game.currentPlayer}"><span class="player-symbol" aria-hidden="true"></span> ${playerName}</strong>
    </div>`;
}

/** @returns Markup for the game screen and exit confirmation. */
function gameMarkup(): string {
  if (!game) return '';
  const columns = settings.size === 36 ? 6 : 4;

  return `
    <section class="screen game">
      <h1 class="sr-only" tabindex="-1">Memory game</h1>
      <header class="topline">
        <div class="scoreboard" id="scoreboard" aria-live="polite">${scoreMarkup()}</div>
        <button class="outline exit-button" data-action="exit">⇥ Exit game</button>
      </header>
      <div class="board" data-size="${settings.size}" style="--columns:${columns}">
        ${game.cards.map(cardMarkup).join('')}
      </div>
      <p class="game-hint" id="game-hint" aria-live="polite">Choose a card to begin.</p>
      <dialog id="exit-dialog">
        <h2>Exit game?</h2>
        <p>Your current progress will be lost.</p>
        <div class="dialog-actions">
          <button class="primary" data-action="resume" autofocus>Back to game</button>
          <button class="outline" data-action="confirm-exit">Exit game</button>
        </div>
      </dialog>
    </section>`;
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
  if (action === 'theme' && (value === 'code' || value === 'food')) settings.theme = value;
  if (action === 'player' && (value === 'blue' || value === 'orange')) settings.firstPlayer = value;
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
