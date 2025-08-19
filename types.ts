export type PlayerColor = 'red' | 'green' | 'yellow' | 'blue';

export type PieceState = 'yard' | 'board' | 'home';

export interface Piece {
  id: number;
  color: PlayerColor;
  state: PieceState;
  position: number; // -1 for yard, 0-51 for main path, 52-57 for home stretch
}

export type GamePhase = 'ROLL' | 'MOVE' | 'GAMEOVER';