import type { MemoryCard, Motif, Player, Settings, TurnResult } from './types';

export class MemoryGame {
  public cards: MemoryCard[];
  public currentPlayer: Player;
  public scores: Record<Player, number> = { blue: 0, orange: 0 };
  public locked = false;
  private selected: MemoryCard[] = [];

  /**
   * Creates and shuffles a new memory board.
   * @param settings - Selected player and board size.
   * @param motifs - Available card motifs.
   * @param random - Random number source used for shuffling.
   */
  constructor(settings: Settings, motifs: Motif[], random: () => number = Math.random) {
    if (motifs.length < settings.size / 2) throw new Error('Not enough card motifs.');
    this.currentPlayer = settings.firstPlayer;
    this.cards = this.createCards(settings.size, motifs);
    this.shuffle(random);
  }

  /**
   * Creates two cards for each selected motif.
   * @param size - Total number of cards.
   * @param motifs - Available motifs.
   * @returns The unshuffled board.
   */
  private createCards(size: number, motifs: Motif[]): MemoryCard[] {
    return Array.from({ length: size }, (_, id) => ({
      id, pairId: Math.floor(id / 2), motif: motifs[Math.floor(id / 2)],
      revealed: false, matched: false,
    }));
  }

  /**
   * Shuffles the cards using the Fisher-Yates algorithm.
   * @param random - Random number source.
   */
  private shuffle(random: () => number): void {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  /**
   * Reveals a valid card and evaluates the selected pair.
   * @param id - Unique card identifier.
   * @returns The result of the turn.
   */
  public flip(id: number): TurnResult {
    const card = this.cards.find((item) => item.id === id);
    if (!card || card.revealed || card.matched || this.locked) return 'ignored';
    card.revealed = true;
    this.selected.push(card);
    if (this.selected.length === 1) return 'first';
    const [first, second] = this.selected;
    if (first.pairId !== second.pairId) {
      this.locked = true;
      return 'miss';
    }
    for (const match of this.selected) {
      match.matched = true;
      match.owner = this.currentPlayer;
    }
    this.scores[this.currentPlayer]++;
    this.selected = [];
    return this.cards.every((item) => item.matched) ? 'finished' : 'match';
  }

  /** Hides a mismatched pair and passes the turn to the other player. */
  public resolveMiss(): void {
    if (!this.locked) return;
    for (const card of this.selected) card.revealed = false;
    this.selected = [];
    this.currentPlayer = this.currentPlayer === 'blue' ? 'orange' : 'blue';
    this.locked = false;
  }

  /**
   * Determines which player has the higher score.
   * @returns The winning player or a draw.
   */
  public winner(): Player | 'draw' {
    if (this.scores.blue === this.scores.orange) return 'draw';
    return this.scores.blue > this.scores.orange ? 'blue' : 'orange';
  }
}
