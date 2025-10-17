import React from 'react';
import type { Board as BoardType } from '../types/game';
import Tile from './Tile';
import './Board.css';

interface BoardProps {
  board: BoardType;
  size: number;
}


const Board: React.FC<BoardProps> = ({ board, size }) => {
  const getCellSize = () => {
    if (size === 3) return '120px';
    if (size === 4) return '100px';
    if (size === 5) return '80px';
    return '70px';
  };

  const cellSize = getCellSize();

  return (
    <div 
      className="board"
      style={{
        gridTemplateColumns: `repeat(${size}, ${cellSize})`,
        gridTemplateRows: `repeat(${size}, ${cellSize})`,
      }}
    >
      {board.map((row, i) =>
        row.map((cell, j) => (
          <div key={`${i}-${j}`} className="cell">
            {cell !== null && <Tile value={cell} />}
          </div>
        ))
      )}
    </div>
  );
};

export default Board;