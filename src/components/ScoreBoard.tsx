import React from 'react';
import './ScoreBoard.css';

interface ScoreBoardProps {
  score: number;
  bestScore: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, bestScore }) => {
  return (
    <div className="scoreboard">
      <div className="score-box">
        <div className="score-label"> Score </div>
        <div className="score-value">{score}</div>
      </div>
      <div className="score-box">
        <div className="score-label"> Best </div>
        <div className="score-value">{bestScore}</div>
      </div>
    </div>
  );
};

export default ScoreBoard;