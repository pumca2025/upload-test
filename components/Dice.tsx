import React, { useState, useEffect } from 'react';

interface DiceProps {
  value: number;
  onRoll: () => void;
  isRolling: boolean;
  canRoll: boolean;
}

const DiceFace: React.FC<{ value: number }> = ({ value }) => {
  const dotPatterns: { [key: number]: string } = {
    1: 'justify-center items-center',
    2: 'justify-between',
    3: 'justify-between items-center',
    4: 'justify-between',
    5: 'justify-between items-center',
    6: 'justify-between',
  };

  const dots = Array(value).fill(0);

  return (
    <div className={`w-full h-full p-2 flex flex-col ${dotPatterns[value]}`}>
      {value === 1 && <span className="dot" />}
      {value === 2 && <><span className="dot self-start" /><span className="dot self-end" /></>}
      {value === 3 && <><span className="dot self-start" /><span className="dot" /><span className="dot self-end" /></>}
      {value === 4 && <div className="flex justify-between w-full h-full"><div className="flex flex-col justify-between"><span className="dot" /><span className="dot" /></div><div className="flex flex-col justify-between"><span className="dot" /><span className="dot" /></div></div>}
      {value === 5 && <div className="flex justify-between w-full h-full"><div className="flex flex-col justify-between"><span className="dot" /><span className="dot" /></div><div className="flex justify-center items-center"><span className="dot" /></div><div className="flex flex-col justify-between"><span className="dot" /><span className="dot" /></div></div>}
      {value === 6 && <div className="flex justify-between w-full h-full"><div className="flex flex-col justify-between"><span className="dot" /><span className="dot" /><span className="dot" /></div><div className="flex flex-col justify-between"><span className="dot" /><span className="dot" /><span className="dot" /></div></div>}
    </div>
  );
};


export const Dice: React.FC<DiceProps> = ({ value, onRoll, isRolling, canRoll }) => {
    const [displayValue, setDisplayValue] = useState(value);

    useEffect(() => {
        if (isRolling) {
            const interval = setInterval(() => {
                setDisplayValue(Math.floor(Math.random() * 6) + 1);
            }, 50);
            setTimeout(() => {
                clearInterval(interval);
                setDisplayValue(value);
            }, 1000);
        } else {
            setDisplayValue(value);
        }
    }, [isRolling, value]);

    return (
        <div
            className={`w-24 h-24 bg-white rounded-lg shadow-lg flex items-center justify-center cursor-pointer transition-all duration-300 transform ${canRoll ? 'hover:scale-110 hover:shadow-2xl' : 'cursor-not-allowed opacity-50'} ${isRolling ? 'animate-spin' : ''}`}
            onClick={canRoll ? onRoll : undefined}
        >
            <style>{`.dot { width: 1.25rem; height: 1.25rem; background-color: #1f2937; border-radius: 50%; }`}</style>
            <DiceFace value={displayValue} />
        </div>
    );
};