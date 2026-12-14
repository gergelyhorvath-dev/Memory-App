export type Player = 'blue' | 'orange';
export type BoardSize = 16 | 24 | 36;
export type ThemeId = 'code' | 'food';
export type Screen = 'home' | 'settings' | 'game' | 'gameover' | 'result';

export interface Motif {
  name: string;
  symbol: string;
  image?: string;
}

export interface Theme {
  id: ThemeId;
  name: string;
  motifs: Motif[];
  backImage?: string;
}

export interface Settings {
  theme: ThemeId;
  firstPlayer: Player;
  size: BoardSize;
}

export interface MemoryCard {
  id: number;
  pairId: number;
  motif: Motif;
  revealed: boolean;
  matched: boolean;
  owner?: Player;
}

export type TurnResult = 'ignored' | 'first' | 'match' | 'miss' | 'finished';
