
import React from 'react';
import { PERLER_PALETTE } from '../constants';

interface BeadGridProps {
  grid: string[][];
  zoom: number;
}

const BeadGrid: React.FC<BeadGridProps> = ({ grid, zoom }) => {
  const getColorHex = (id: string) => {
    return PERLER_PALETTE.find(c => c.id === id)?.hex || '#FFFFFF';
  };

  return (
    <div 
      className="grid gap-px bg-gray-200 border-4 border-gray-300 rounded-lg overflow-hidden shadow-2xl mx-auto"
      style={{
        gridTemplateColumns: `repeat(32, minmax(0, 1fr))`,
        width: `${32 * zoom}px`,
        height: `${32 * zoom}px`
      }}
    >
      {grid.flat().map((colorId, idx) => (
        <div
          key={idx}
          className="relative group cursor-help transition-transform hover:scale-125 hover:z-10"
          style={{ backgroundColor: getColorHex(colorId) }}
          title={`${colorId}: ${PERLER_PALETTE.find(c => c.id === colorId)?.name}`}
        >
          {/* Bead visual effect */}
          <div className="absolute inset-0 rounded-full bead-shadow opacity-60"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-1/3 h-1/3 rounded-full bg-black/10"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BeadGrid;
