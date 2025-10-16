import type { Board, Direction, MoveResult } from '../types/game';


// Initialize empty board
export const createEmptyBoard = (size: number): Board => {
  return Array(size).fill(null).map(() => Array(size).fill(null));
};

// Add random tile (2 or 4) to empty position
export const addRandomTile = (board: Board): Board => {
  const emptyPositions: [number, number][] = [];
  
  board.forEach((row, i) => {
    row.forEach((cell, j) => {
      if (cell === null) {
        emptyPositions.push([i, j]);
      }
    });
  });

  if (emptyPositions.length === 0) return board;

  const [row, col] = emptyPositions[Math.floor(Math.random() * emptyPositions.length)];
  const value = Math.random() < 0.9 ? 2 : 4;
  
  const newBoard = board.map(r => [...r]);
  newBoard[row][col] = value;
  
  return newBoard;
};

// Initialize board with 2 random tiles
export const initializeBoard = (size: number): Board => {
  let board = createEmptyBoard(size);
  board = addRandomTile(board);
  board = addRandomTile(board);
  return board;
};

// Move and merge tiles in one direction
const slideAndMerge = (row: (number | null)[]): { row: (number | null)[], score: number } => {
  // Remove nulls
  const filtered = row.filter(cell => cell !== null) as number[];
  
  let score = 0;
  const merged: number[] = [];
  
  for (let i = 0; i < filtered.length; i++) {
    if (i < filtered.length - 1 && filtered[i] === filtered[i + 1]) {
      const mergedValue = filtered[i] * 2;
      merged.push(mergedValue);
      score += mergedValue;
      i++; // Skip next tile
    } else {
      merged.push(filtered[i]);
    }
  }
  
  // Pad with nulls
  while (merged.length < row.length) {
    merged.push(null as any);
  }
  
  return { row: merged, score };
};

// Rotate board for different directions
const rotateBoard = (board: Board): Board => {
  const size = board.length;
  const rotated = createEmptyBoard(size);
  
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      rotated[j][size - 1 - i] = board[i][j];
    }
  }
  
  return rotated;
};

// Move tiles in specified direction
export const move = (board: Board, direction: Direction): MoveResult => {
  let workingBoard = board.map(row => [...row]);
  let totalScore = 0;
  
  // Rotate board to make all moves equivalent to "left"
  switch (direction) {
    case 'up':
      workingBoard = rotateBoard(rotateBoard(rotateBoard(workingBoard)));
      break;
    case 'down':
      workingBoard = rotateBoard(workingBoard);
      break;
    case 'right':
      workingBoard = rotateBoard(rotateBoard(workingBoard));
      break;
    // 'left' needs no rotation
  }
  
  // Process each row
  const processedBoard = workingBoard.map(row => {
    const { row: newRow, score } = slideAndMerge(row);
    totalScore += score;
    return newRow;
  });
  
  // Rotate back
  let finalBoard = processedBoard;
  switch (direction) {
    case 'up':
      finalBoard = rotateBoard(processedBoard);
      break;
    case 'down':
      finalBoard = rotateBoard(rotateBoard(rotateBoard(processedBoard)));
      break;
    case 'right':
      finalBoard = rotateBoard(rotateBoard(processedBoard));
      break;
  }
  
  // Check if board changed
  const moved = JSON.stringify(board) !== JSON.stringify(finalBoard);
  
  return { board: finalBoard, score: totalScore, moved };
};

// Check if any moves are possible
export const canMove = (board: Board): boolean => {
  const size = board.length;
  
  // Check for empty cells
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (board[i][j] === null) return true;
    }
  }
  
  // Check for possible merges
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const current = board[i][j];
      
      // Check right
      if (j < size - 1 && board[i][j + 1] === current) return true;
      
      // Check down
      if (i < size - 1 && board[i + 1][j] === current) return true;
    }
  }
  
  return false;
};

// Check if player won (reached 2048)
export const hasWon = (board: Board): boolean => {
  return board.some(row => row.some(cell => cell === 2048));
};

// Get best score from localStorage
export const getBestScore = (): number => {
  const stored = localStorage.getItem('2048-best-score');
  return stored ? parseInt(stored, 10) : 0;
};

// Save best score to localStorage
export const saveBestScore = (score: number): void => {
  const currentBest = getBestScore();
  if (score > currentBest) {
    localStorage.setItem('2048-best-score', score.toString());
  }
};