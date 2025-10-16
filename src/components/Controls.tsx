import React from 'react';
import './Controls.css';

interface ControlsProps {
  boardSize: number;
  onBoardSizeChange: (size: number) => void;
  onRestart: () => void;
}

const Controls: React.FC<ControlsProps> = ({ boardSize, onBoardSizeChange, onRestart }) => {
  return (
    <div className="controls">
      <button onClick={onRestart} className="btn-restart">
        New Game
      </button>
      
      <div className="board-size-control">
        <label htmlFor="board-size">Board Size:</label>
        <select
          id="board-size"
          value={boardSize}
          onChange={(e) => onBoardSizeChange(parseInt(e.target.value))}
        >
          <option value={3}>3x3</option>
          <option value={4}>4x4</option>
          <option value={5}>5x5</option>
          <option value={6}>6x6</option>
        </select>
      </div>
    </div>
  );
};

export default Controls;