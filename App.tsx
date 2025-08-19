import React, { useState, useEffect, useCallback } from 'react';
import { Board } from './components/Board';
import { Dice } from './components/Dice';
import { Piece, PlayerColor, GamePhase } from './types';
import {
  PLAYER_COLORS,
  START_POSITIONS,
  HOME_ENTRANCE,
  TOTAL_PATH_SQUARES,
  YARD_POSITION,
  HOME_POSITION,
  HOME_STRETCH_START,
  SAFE_SPOTS
} from './constants';

const createInitialPieces = (): Piece[] => {
  const pieces: Piece[] = [];
  let id = 0;
  PLAYER_COLORS.forEach(color => {
    for (let i = 0; i < 4; i++) {
      pieces.push({ id: id++, color, state: 'yard', position: YARD_POSITION });
    }
  });
  return pieces;
};

const GameStatus: React.FC<{ message: string; color: PlayerColor }> = ({ message, color }) => {
    const colorClasses: Record<PlayerColor, string> = {
        red: 'text-red-500',
        green: 'text-green-500',
        yellow: 'text-yellow-400',
        blue: 'text-blue-500'
    };
    return <h2 className={`text-2xl md:text-3xl font-bold mb-4 text-center capitalize ${colorClasses[color]}`}>{message}</h2>;
};

const App: React.FC = () => {
  const [pieces, setPieces] = useState<Piece[]>(createInitialPieces);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceValue, setDiceValue] = useState(6);
  const [gamePhase, setGamePhase] = useState<GamePhase>('ROLL');
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState<PlayerColor | null>(null);

  const currentPlayer = PLAYER_COLORS[currentPlayerIndex];

  const getMovablePieces = useCallback((player: PlayerColor, roll: number): number[] => {
    if (gamePhase !== 'MOVE') return [];
    
    return pieces
      .filter(p => p.color === player)
      .filter(p => {
        if (p.state === 'yard') {
          return roll === 6;
        }
        if (p.state === 'board') {
            const start = START_POSITIONS[p.color];
            // A player's home entry is always at a normalized position of 50
            const normalizedHomeEntrance = 50;
            const normalizedPosition = (p.position - start + TOTAL_PATH_SQUARES) % TOTAL_PATH_SQUARES;

            // Check if the move would overshoot the home path
            if (normalizedPosition + roll > normalizedHomeEntrance) {
                const stepsIntoHome = (normalizedPosition + roll) - normalizedHomeEntrance - 1;
                return stepsIntoHome < 6; // Home path has 6 squares (0-5)
            }
            return true;
        }
        if (p.state === 'home') {
          return (p.position + roll) < (HOME_STRETCH_START + 6);
        }
        return false;
      })
      .map(p => p.id);
  }, [pieces, gamePhase]);

  const movablePieces = getMovablePieces(currentPlayer, diceValue);

  const nextTurn = useCallback(() => {
    setCurrentPlayerIndex(prev => (prev + 1) % PLAYER_COLORS.length);
    setGamePhase('ROLL');
  }, []);
  
  useEffect(() => {
    if (gamePhase === 'MOVE' && movablePieces.length === 0) {
      setTimeout(() => {
        nextTurn();
      }, 1000);
    }
  }, [gamePhase, movablePieces.length, nextTurn]);
  
  const handleDiceRoll = () => {
    if (gamePhase !== 'ROLL' || isRolling) return;
    setIsRolling(true);
    const roll = Math.floor(Math.random() * 6) + 1;
    
    setTimeout(() => {
      setDiceValue(roll);
      setGamePhase('MOVE');
      setIsRolling(false);
    }, 1000);
  };
  
  const handlePieceMove = (pieceId: number) => {
    if (!movablePieces.includes(pieceId)) return;
    
    const pieceToMove = pieces.find(p => p.id === pieceId)!;
    
    let newPieces = [...pieces];
    
    if (pieceToMove.state === 'yard' && diceValue === 6) {
        pieceToMove.state = 'board';
        pieceToMove.position = START_POSITIONS[pieceToMove.color];
    } else if (pieceToMove.state === 'board') {
        const color = pieceToMove.color;
        const start = START_POSITIONS[color];
        const normalizedPosition = (pieceToMove.position - start + TOTAL_PATH_SQUARES) % TOTAL_PATH_SQUARES;
        const normalizedHomeEntrance = 50;
        
        if (normalizedPosition + diceValue > normalizedHomeEntrance) {
            const stepsIntoHome = (normalizedPosition + diceValue) - normalizedHomeEntrance - 1;
            pieceToMove.state = 'home';
            pieceToMove.position = HOME_STRETCH_START + stepsIntoHome;
        } else {
            const newNormalizedPosition = normalizedPosition + diceValue;
            pieceToMove.position = (start + newNormalizedPosition) % TOTAL_PATH_SQUARES;
        }
    } else if (pieceToMove.state === 'home') {
        pieceToMove.position += diceValue;
    }
    
    // check for finishing piece
    if (pieceToMove.position === HOME_STRETCH_START + 5) { // 5 is the final home spot
        pieceToMove.position = HOME_POSITION;
    }

    // Capture opponent piece
    if (pieceToMove.state === 'board' && !SAFE_SPOTS.includes(pieceToMove.position)) {
        newPieces = newPieces.map(p => {
            if (p.color !== pieceToMove.color && p.position === pieceToMove.position && p.state === 'board') {
                return { ...p, state: 'yard', position: YARD_POSITION };
            }
            return p;
        });
    }

    setPieces(newPieces.map(p => p.id === pieceId ? pieceToMove : p));

    // Check for win condition
    const currentPlayerPieces = newPieces.filter(p => p.color === currentPlayer);
    if (currentPlayerPieces.every(p => p.position === HOME_POSITION)) {
        setWinner(currentPlayer);
        setGamePhase('GAMEOVER');
        return;
    }

    if (diceValue === 6 || pieceToMove.position === HOME_POSITION) {
        setGamePhase('ROLL');
    } else {
        nextTurn();
    }
  };
  
  const handleReset = () => {
      setPieces(createInitialPieces());
      setCurrentPlayerIndex(0);
      setDiceValue(6);
      setGamePhase('ROLL');
      setWinner(null);
  };

  const getStatusMessage = () => {
      if (winner) return `${winner} wins!`;
      if (gamePhase === 'ROLL') return `${currentPlayer}'s turn to roll`;
      if (gamePhase === 'MOVE') {
          if (movablePieces.length > 0) return `${currentPlayer} rolled a ${diceValue}. Move a piece.`;
          return `${currentPlayer} rolled a ${diceValue}. No possible moves.`;
      }
      return '';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-wider">Ludo Game</h1>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-7xl">
        <div className="flex-shrink-0">
          <Board pieces={pieces} movablePieces={movablePieces} onPieceClick={handlePieceMove} />
        </div>
        
        <div className="flex flex-col items-center justify-center gap-6 p-6 bg-slate-800/50 rounded-2xl shadow-lg w-full md:w-64">
          {winner ? (
            <div className='text-center'>
                 <GameStatus message={getStatusMessage()} color={winner} />
                 <button onClick={handleReset} className="mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-xl font-bold transition-colors">
                    Play Again
                 </button>
            </div>
          ) : (
            <>
                <GameStatus message={getStatusMessage()} color={currentPlayer} />
                <Dice
                    value={diceValue}
                    onRoll={handleDiceRoll}
                    isRolling={isRolling}
                    canRoll={gamePhase === 'ROLL' && !isRolling}
                />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
