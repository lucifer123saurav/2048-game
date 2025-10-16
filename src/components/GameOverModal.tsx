import React from 'react';
import './GameOverModal.css';

interface GameOverModalProps {
  isWin: boolean;
  score: number;
  onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ isWin, score, onRestart }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className={isWin ? 'modal-title-win' : 'modal-title-lose'}>
          {isWin ? '🎉 You Win!' : '😔 Game Over'}
        </h2>
        <p className="modal-message">
          {isWin ? 'You reached 2048!' : 'No more moves available'}
        </p>
        <p className="modal-score">
          Final Score: <strong>{score}</strong>
        </p>
        <button onClick={onRestart} className="modal-button">
          Try Again
        </button>
      </div>
    </div>
  );
};

export default GameOverModal;