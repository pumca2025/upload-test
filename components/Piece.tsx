import React from 'react';
import { PlayerColor } from '../types';

interface PieceProps {
  color: PlayerColor;
  isMovable: boolean;
  onClick: () => void;
}

const colorClasses: Record<PlayerColor, { bg: string; border: string }> = {
  red: { bg: 'bg-red-500', border: 'border-red-700' },
  green: { bg: 'bg-green-500', border: 'border-green-700' },
  yellow: { bg: 'bg-yellow-400', border: 'border-yellow-600' },
  blue: { bg: 'bg-blue-500', border: 'border-blue-700' },
};

export const Piece: React.FC<PieceProps> = ({ color, isMovable, onClick }) => {
  return (
    <div
      className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 transform
        ${colorClasses[color].bg} border-4 ${colorClasses[color].border}
        ${isMovable ? 'animate-pulse scale-110 shadow-lg' : 'shadow-md'}`}
      onClick={onClick}
    >
      <div className="w-4 h-4 md:w-5 md:h-5 bg-white rounded-full opacity-80" />
    </div>
  );
};