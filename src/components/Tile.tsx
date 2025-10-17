import React from 'react';
import './Tile.css';

interface TileProps {
  value: number;
  isNew?: boolean;
  isMerged?: boolean;
}

const Tile: React.FC<TileProps> = ({ value, isNew, isMerged }) => {
  const className = `tile tile-${value} ${isNew ? 'tile-new' : ''} ${isMerged ? 'tile-merged' : ''}`;
  
  return (
    <div className={className}>
        
      {value}
    </div>
  );
};

export default Tile;