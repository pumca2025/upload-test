import { PlayerColor } from './types';

export const PLAYER_COLORS: PlayerColor[] = ['red', 'green', 'yellow', 'blue'];

export const START_POSITIONS: Record<PlayerColor, number> = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
};

export const HOME_ENTRANCE: Record<PlayerColor, number> = {
  red: 50,
  green: 11,
  yellow: 24,
  blue: 37,
};

export const HOME_STRETCH_START = 52;
export const TOTAL_PATH_SQUARES = 52;
export const YARD_POSITION = -1;
export const HOME_POSITION = 100;

export const SAFE_SPOTS: number[] = [0, 8, 13, 21, 26, 34, 39, 47];

export const YARD_COORDS: Record<PlayerColor, { gridArea: string }> = {
    red: { gridArea: '1 / 1 / 7 / 7' },
    green: { gridArea: '1 / 10 / 7 / 16' },
    yellow: { gridArea: '10 / 10 / 16 / 16' },
    blue: { gridArea: '10 / 1 / 16 / 7' },
};

export const PATH_COORDS: { gridRow: number; gridColumn: number }[] = [
    // Red Path
    { gridRow: 7, gridColumn: 2 }, { gridRow: 7, gridColumn: 3 }, { gridRow: 7, gridColumn: 4 }, { gridRow: 7, gridColumn: 5 }, { gridRow: 7, gridColumn: 6 },
    { gridRow: 6, gridColumn: 7 }, { gridRow: 5, gridColumn: 7 }, { gridRow: 4, gridColumn: 7 }, { gridRow: 3, gridColumn: 7 }, { gridRow: 2, gridColumn: 7 },
    { gridRow: 1, gridColumn: 7 }, { gridRow: 1, gridColumn: 8 }, { gridRow: 1, gridColumn: 9 },
    // Green Path
    { gridRow: 2, gridColumn: 10 }, { gridRow: 3, gridColumn: 10 }, { gridRow: 4, gridColumn: 10 }, { gridRow: 5, gridColumn: 10 }, { gridRow: 6, gridColumn: 10 },
    { gridRow: 7, gridColumn: 11 }, { gridRow: 7, gridColumn: 12 }, { gridRow: 7, gridColumn: 13 }, { gridRow: 7, gridColumn: 14 }, { gridRow: 7, gridColumn: 15 },
    { gridRow: 7, gridColumn: 16 }, { gridRow: 8, gridColumn: 16 }, { gridRow: 9, gridColumn: 16 },
    // Yellow Path
    { gridRow: 10, gridColumn: 15 }, { gridRow: 10, gridColumn: 14 }, { gridRow: 10, gridColumn: 13 }, { gridRow: 10, gridColumn: 12 }, { gridRow: 10, gridColumn: 11 },
    { gridRow: 11, gridColumn: 10 }, { gridRow: 12, gridColumn: 10 }, { gridRow: 13, gridColumn: 10 }, { gridRow: 14, gridColumn: 10 }, { gridRow: 15, gridColumn: 10 },
    { gridRow: 16, gridColumn: 10 }, { gridRow: 16, gridColumn: 9 }, { gridRow: 16, gridColumn: 8 },
    // Blue Path
    { gridRow: 15, gridColumn: 7 }, { gridRow: 14, gridColumn: 7 }, { gridRow: 13, gridColumn: 7 }, { gridRow: 12, gridColumn: 7 }, { gridRow: 11, gridColumn: 7 },
    { gridRow: 10, gridColumn: 6 }, { gridRow: 10, gridColumn: 5 }, { gridRow: 10, gridColumn: 4 }, { gridRow: 10, gridColumn: 3 }, { gridRow: 10, gridColumn: 2 },
    { gridRow: 10, gridColumn: 1 }, { gridRow: 9, gridColumn: 1 }, { gridRow: 8, gridColumn: 1 },
];

export const HOME_PATH_COORDS: Record<PlayerColor, { gridRow: number; gridColumn: number }[]> = {
    red: [
        { gridRow: 8, gridColumn: 2 }, { gridRow: 8, gridColumn: 3 }, { gridRow: 8, gridColumn: 4 }, { gridRow: 8, gridColumn: 5 }, { gridRow: 8, gridColumn: 6 }, { gridRow: 8, gridColumn: 7 }
    ],
    green: [
        { gridRow: 2, gridColumn: 9 }, { gridRow: 3, gridColumn: 9 }, { gridRow: 4, gridColumn: 9 }, { gridRow: 5, gridColumn: 9 }, { gridRow: 6, gridColumn: 9 }, { gridRow: 7, gridColumn: 9 }
    ],
    yellow: [
        { gridRow: 9, gridColumn: 15 }, { gridRow: 9, gridColumn: 14 }, { gridRow: 9, gridColumn: 13 }, { gridRow: 9, gridColumn: 12 }, { gridRow: 9, gridColumn: 11 }, { gridRow: 9, gridColumn: 10 }
    ],
    blue: [
        { gridRow: 15, gridColumn: 8 }, { gridRow: 14, gridColumn: 8 }, { gridRow: 13, gridColumn: 8 }, { gridRow: 12, gridColumn: 8 }, { gridRow: 11, gridColumn: 8 }, { gridRow: 10, gridColumn: 8 }
    ],
};