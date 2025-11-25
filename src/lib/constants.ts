export const CELL = Object.freeze({
	EMPTY: 0,
	START: -1,
	TARGET: -2,
	WALL: 1,
	PATH: 2,
	FRONTIER: 3,
	VISITED: 4
});

export const moves = [
	[1, 0],
	[0, 1],
	[-1, 0],
	[0, -1]
];

export const movesWithDiagonals = [
	[1, 0],
	[0, 1],
	[-1, 0],
	[0, -1],
	[-1, -1],
	[-1, 1],
	[1, -1],
	[1, 1]
];
