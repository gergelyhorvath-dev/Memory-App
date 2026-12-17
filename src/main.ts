import './styles.scss';
import { MemoryGame } from './game';
import { themes } from './themes';
import type { BoardSize, MemoryCard, Motif, Player, Screen, Settings } from './types';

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
    <div class="selection-summary" aria-live="polite"><span>${chosen.theme ? theme.name : 'Game theme'}</span><i aria-hidden="true"></i><span>${chosen.player ? (settings.firstPlayer === 'blue' ? 'Blue Player' : 'Orange Player') : 'Player'}</span><i aria-hidden="true"></i><span>${chosen.size ? `${settings.size} cards` : 'Board size'}</span><button class="primary start-button" data-action="start" ${ready ? '' : 'disabled'}>
    <img class="start-icon" src="./assets/start-icon.svg" alt="">
    <img class="start-icon-hover" src="./assets/start-icon-hover.svg" alt="">
    <span>Start</span>
    </button></div></div></div></div></section>`;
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
      <dialog id="exit-dialog" aria-labelledby="exit-title">
        <h2 id="exit-title">Are you sure you want to quit the game?</h2>
        <div class="dialog-actions">
          <button class="dialog-back" data-action="resume" autofocus>${settings.theme === 'food' ? 'No, back to game' : 'Back to game'}</button>
          <button class="dialog-exit" data-action="confirm-exit">Exit game</button>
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

/** Returns the final score using the selected theme's player symbols. */
function finalScoreMarkup(): string {
  if (!game) return '';
  const food = settings.theme === 'food';
  const players: Player[] = food ? ['orange', 'blue'] : ['blue', 'orange'];
  return `<div class="final-scores" aria-label="Final score">${players.map((player) => {
    const name = player === 'blue' ? 'Blue' : 'Orange';
    return `<span class="final-score ${player}"><span class="result-player-symbol" aria-hidden="true"></span><span class="${food ? 'sr-only' : 'score-name'}">${name}</span><strong>${game!.scores[player]}</strong></span>`;
  }).join('')}</div>`;
}

/** Returns the short game-over screen with the final points. */
function gameOverMarkup(): string {
  const title = settings.theme === 'food'
    ? 'GAME OVER'
    : '<img src="./assets/code-game-over.svg" alt="Game over">';
  return `<section class="screen result game-over">
    <div class="result-content">
      <h1 class="game-over-title" tabindex="-1">${title}</h1>
      <div class="final-score-group"><p>Final score</p>${finalScoreMarkup()}</div>
    </div>
  </section>`;
}

/**
 * Returns the winner or draw screen for the selected theme.
 * @param winner - Winning player or draw.
 */
function winnerMarkup(winner: Player | 'draw'): string {
  const food = settings.theme === 'food';
  const draw = winner === 'draw';
  const name = winner === 'blue' ? 'Blue Player' : 'Orange Player';
  const title = draw
    ? (food ? 'DRAW' : '<img src="./assets/code-draw-title.svg" alt="Draw">')
    : (food ? name : name.toUpperCase());
  const graphic = draw ? `${settings.theme}-draw.svg` : `${food ? 'food-' : ''}winner-${winner}.svg`;
  const confetti = !food && !draw ? '<img class="result-confetti" src="./assets/Confetti.svg" alt="">' : '';
  return `<section class="screen result ${draw ? 'draw-result' : 'winner-result'}">
    ${confetti}
    <div class="result-content">
      <div class="result-heading">
        <p>${draw ? 'It’s a' : 'The winner is'}</p>
        <h1 class="${winner}" tabindex="-1">${title}</h1>
      </div>
      <div class="result-figure"><img src="./assets/${graphic}" alt=""></div>
      <button class="result-home" data-action="home">${food ? 'home' : 'Back to start'}</button>
      <p class="sr-only">Final score: Blue ${game!.scores.blue}, Orange ${game!.scores.orange}.</p>
    </div>
  </section>`;
}

/** @returns Markup for the current result stage. */
function resultMarkup(intermediate: boolean): string {
  if (!game) return '';
  return intermediate ? gameOverMarkup() : winnerMarkup(game.winner());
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
