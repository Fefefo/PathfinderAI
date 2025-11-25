import { CELL } from './constants';

export function positionToString(pos: number[]) {
	return pos[0] + ',' + pos[1];
}

export function delay(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

export function colorPathWithMoves(map: number[][], startPos: number[], path: number[][]) {
	let currPos = startPos;
	// while (path.length > 0) {
	setInterval(() => {
		if (path.length > 1) {
			const move = path.shift()!;
			currPos = [currPos[0] + move[0], currPos[1] + move[1]];
			map[currPos[0]][currPos[1]] = CELL.PATH;
		}
	}, 40);
	// }
}

export function calcManhattan(map: number[][], target: number[]): number[][] | null {
	if (!map[0]) return null;
	const result: number[][] = [];
	for (let i = 0; i < map.length; i++) {
		const row: number[] = [];
		for (let j = 0; j < map[0].length; j++) {
			row[j] = Math.abs(i - target[0]) + Math.abs(j - target[1]);
		}
		result[i] = row;
	}
	return result;
}

export class PriorityQueue {
	items: any[];
	constructor() {
		this.items = [];
	}

	enqueue(element: any, priority: number) {
		this.items.push({ element, priority });
		this.items.sort((a, b) => a.priority - b.priority);
	}

	dequeue() {
		return this.items.shift().element;
	}

	isEmpty() {
		return this.items.length === 0;
	}
}
