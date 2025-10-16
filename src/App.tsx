import React, { useState, useEffect, useCallback } from 'react';
import type { GameState, Direction } from './types/game';
import { 
  initializeBoard, 
  move, 
  addRandomTile, 
  canMove, 
  hasWon,
  getBestScore,
  saveBestScore
} from './utils/gameLogic';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';
import Controls from './components/Controls';
import GameOverModal from './components/GameOverModal';
import './App.css';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: initializeBoard(4),
    tiles: [],
    score: 0,
    bestScore: getBestScore(),
    gameOver: false,
    gameWon: false,
    boardSize: 4,
  });

  // Make a move
  const makeMove = useCallback((direction: Direction) => {
    if (gameState.gameOver) return;

    const result = move(gameState.board, direction);
    
    if (!result.moved) return; // No change, invalid move

    let newBoard = result.board;
    newBoard = addRandomTile(newBoard);
    
    const newScore = gameState.score + result.score;
    const newBestScore = Math.max(gameState.bestScore, newScore);
    
    saveBestScore(newBestScore);

    const won = hasWon(newBoard);
    const gameOver = !canMove(newBoard);

    setGameState({
      ...gameState,
      board: newBoard,
      score: newScore,
      bestScore: newBestScore,
      gameOver,
      gameWon: won,
    });
  }, [gameState]);

  // Handle keyboard input
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameState.gameOver) return;

    const directionMap: { [key: string]: Direction } = {
      'ArrowUp': 'up',
      'ArrowDown': 'down',
      'ArrowLeft': 'left',
      'ArrowRight': 'right',
    };

    const direction = directionMap[e.key];
    if (!direction) return;

    e.preventDefault();
    makeMove(direction);
  }, [makeMove, gameState.gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Restart game
  const restartGame = () => {
    setGameState({
      board: initializeBoard(gameState.boardSize),
      tiles: [],
      score: 0,
      bestScore: gameState.bestScore,
      gameOver: false,
      gameWon: false,
      boardSize: gameState.boardSize,
    });
  };

  // Change board size
  const changeBoardSize = (size: number) => {
    setGameState({
      board: initializeBoard(size),
      tiles: [],
      score: 0,
      bestScore: gameState.bestScore,
      gameOver: false,
      gameWon: false,
      boardSize: size,
    });
  };

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <div className="header">
          <h1 className="title">2048</h1>
          <ScoreBoard score={gameState.score} bestScore={gameState.bestScore} />
        </div>

        {/* Instructions */}
        <div className="instructions">
          <p>
            <strong>How to play:</strong> Use arrow keys (↑ ↓ ← →) to move tiles. 
            Tiles with the same number merge into one. Reach <strong>2048</strong> to win!
          </p>
        </div>

        {/* Controls */}
        <Controls
          boardSize={gameState.boardSize}
          onBoardSizeChange={changeBoardSize}
          onRestart={restartGame}
        />

        {/* Game Board */}
        <Board board={gameState.board} size={gameState.boardSize} />

        {/* Mobile Hint */}
        <div className="mobile-hint">
          <p>💡 Use arrow keys to play</p>
        </div>

        {/* Game Over Modal */}
        {(gameState.gameOver || gameState.gameWon) && (
          <GameOverModal
            isWin={gameState.gameWon}
            score={gameState.score}
            onRestart={restartGame}
          />
        )}
      </div>
    </div>
  );
};

export default App;