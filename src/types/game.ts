export type Tile = {
  id: string;
  value: number;
  row: number;
  col: number;
  isNew?: boolean;
  isMerged?: boolean;
};

export type Board = (number | null)[][];

export type Direction = 'up' | 'down' | 'left' | 'right';

export type GameState = {
  board: Board;
  tiles: Tile[];
  score: number;
  bestScore: number;
  gameOver: boolean;
  gameWon: boolean;
  boardSize: number;
};

export type MoveResult = {
  board: Board;
  score: number;
  moved: boolean;
};