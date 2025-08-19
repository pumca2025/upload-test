import React from 'react';
import { Piece as PieceType, PlayerColor } from '../types';
import { PATH_COORDS, HOME_PATH_COORDS, SAFE_SPOTS, START_POSITIONS, YARD_COORDS, PLAYER_COLORS } from '../constants';
import { Piece } from './Piece';

interface BoardProps {
  pieces: PieceType[];
  movablePieces: number[];
  onPieceClick: (pieceId: number) => void;
}

const colorClasses: Record<PlayerColor, { bg: string, home: string }> = {
  red: { bg: 'bg-red-700', home: 'bg-red-500' },
  green: { bg: 'bg-green-700', home: 'bg-green-500' },
  yellow: { bg: 'bg-yellow-600', home: 'bg-yellow-400' },
  blue: { bg: 'bg-blue-700', home: 'bg-blue-500' },
};

const StarIcon = () => (
  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
  </svg>
);

const Yard: React.FC<{ color: PlayerColor, children: React.ReactNode }> = ({ color, children }) => {
    return (
        <div className={`relative ${colorClasses[color].bg} rounded-2xl shadow-inner`} style={YARD_COORDS[color]}>
            <div className="absolute inset-2 bg-slate-800/50 rounded-lg flex items-center justify-center">
                <div className="grid grid-cols-2 grid-rows-2 gap-4">
                    {children}
                </div>
            </div>
        </div>
    );
};

export const Board: React.FC<BoardProps> = ({ pieces, movablePieces, onPieceClick }) => {
  
  const renderPiecesOnBoard = () => {
    const piecesOnBoard = pieces.filter(p => p.state === 'board' || p.state === 'home');
    return piecesOnBoard.map(piece => {
      let coords;
      if (piece.state === 'board') {
        coords = PATH_COORDS[piece.position];
      } else { // 'home' state
        coords = HOME_PATH_COORDS[piece.color][piece.position - 52];
      }

      if (!coords) return null;
      
      const piecesAtSamePosition = piecesOnBoard.filter(p => p.position === piece.position && p.state === piece.state);
      const pieceIndex = piecesAtSamePosition.findIndex(p => p.id === piece.id);
      
      const offset = piecesAtSamePosition.length > 1 ? `translate(${pieceIndex * 6 - (piecesAtSamePosition.length-1)*3}px, ${pieceIndex * 6 - (piecesAtSamePosition.length-1)*3}px)` : '';

      return (
        <div
          key={piece.id}
          className="absolute z-10"
          style={{ 
              top: `calc(${(coords.gridRow - 1) * (100 / 16)}% + 50% / 16)`,
              left: `calc(${(coords.gridColumn - 1) * (100 / 16)}% + 50% / 16)`,
              transform: `translate(-50%, -50%) ${offset}`,
              transition: 'top 0.5s ease-in-out, left 0.5s ease-in-out',
            }}
        >
          <Piece
            color={piece.color}
            isMovable={movablePieces.includes(piece.id)}
            onClick={() => onPieceClick(piece.id)}
          />
        </div>
      );
    });
  };

  const renderYardPieces = (color: PlayerColor) => {
    const yardPieces = pieces.filter(p => p.color === color && p.state === 'yard');
    const placeholders = Array(4 - yardPieces.length).fill(null);
    return (
        <>
            {yardPieces.map(piece => (
                <Piece
                    key={piece.id}
                    color={piece.color}
                    isMovable={movablePieces.includes(piece.id)}
                    onClick={() => onPieceClick(piece.id)}
                />
            ))}
            {placeholders.map((_, index) => (
                <div key={`placeholder-${index}`} className="w-10 h-10 rounded-full bg-slate-900/50"></div>
            ))}
        </>
    );
  };
  
  return (
    <div className="relative w-[90vw] h-[90vw] md:w-[70vh] md:h-[70vh] max-w-[800px] max-h-[800px]">
      <div className="w-full h-full grid grid-cols-[6fr,3fr,6fr] grid-rows-[6fr,3fr,6fr] gap-1 bg-slate-900 p-2 rounded-2xl shadow-2xl">
        <div className={`relative ${colorClasses['red'].bg} rounded-tl-2xl`}>
             <Yard color="red">{renderYardPieces('red')}</Yard>
        </div>
        <div className="bg-green-700 rounded-tr-2xl">
             <Yard color="green">{renderYardPieces('green')}</Yard>
        </div>
         <div className="bg-blue-700 rounded-bl-2xl">
            <Yard color="blue">{renderYardPieces('blue')}</Yard>
        </div>
        <div className="bg-yellow-600 rounded-br-2xl">
             <Yard color="yellow">{renderYardPieces('yellow')}</Yard>
        </div>

        {/* Center Home Triangle */}
        <div className="bg-slate-800 relative" style={{ gridArea: '2 / 2 / 3 / 3'}}>
             <div className="absolute w-0 h-0 border-l-[50%] border-r-[50%] border-b-[100%] border-l-transparent border-r-transparent border-b-red-500" style={{width: '100%', height: '100%', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(180deg)'}} />
            <div className="absolute w-0 h-0 border-l-[50%] border-r-[50%] border-b-[100%] border-l-transparent border-r-transparent border-b-green-500" style={{width: '100%', height: '100%', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(-90deg)'}} />
            <div className="absolute w-0 h-0 border-l-[50%] border-r-[50%] border-b-[100%] border-l-transparent border-r-transparent border-b-yellow-400" style={{width: '100%', height: '100%', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}} />
            <div className="absolute w-0 h-0 border-l-[50%] border-r-[50%] border-b-[100%] border-l-transparent border-r-transparent border-b-blue-500" style={{width: '100%', height: '100%', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(90deg)'}} />
        </div>

        {/* Paths */}
        <div className="col-start-2 row-start-1 bg-green-700"></div>
        <div className="col-start-3 row-start-2 bg-yellow-600"></div>
        <div className="col-start-2 row-start-3 bg-blue-700"></div>
        <div className="col-start-1 row-start-2 bg-red-700"></div>
      </div>
      
      <div className="absolute top-0 left-0 w-full h-full grid grid-cols-15 grid-rows-15">
        {PATH_COORDS.map((coord, index) => {
           const colorKey = PLAYER_COLORS.find(c => START_POSITIONS[c] === index);
           const isSafe = SAFE_SPOTS.includes(index);
           return (
            <div key={index} className={`border border-slate-600/50 flex items-center justify-center ${colorKey ? colorClasses[colorKey].bg : ''}`} style={{gridRow: coord.gridRow, gridColumn: coord.gridColumn}}>
                {isSafe && !colorKey && <StarIcon />}
            </div>
           )
        })}
        {PLAYER_COLORS.map(color => 
            HOME_PATH_COORDS[color].map((coord, index) => (
                <div key={`${color}-${index}`} className={`${colorClasses[color].home} border border-slate-600/50`} style={{gridRow: coord.gridRow, gridColumn: coord.gridColumn}}></div>
            ))
        )}
      </div>

      {/* Render pieces on top of the board grid */}
      <div className="absolute top-0 left-0 w-full h-full">
         {renderPiecesOnBoard()}
      </div>
    </div>
  );
};