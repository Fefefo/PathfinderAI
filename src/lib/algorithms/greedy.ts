import { CELL, moves as defaultMoves } from '$lib/constants';
import {
	delay,
	positionToString,
	colorPathWithMoves,
	PriorityQueue,
	calcManhattan
} from '$lib/utils';

export async function greedy(
	map: number[][],
	startPos: number[],
	target: number[],
	delayMs = 1,
	moves = defaultMoves
): Promise<number[][] | null> {
	if (!map[0]) return null;
	const heur = calcManhattan(map, target)!;

	const MIN = 0;
	const MAX_X = map.length - 1;
	const MAX_Y = map[0].length - 1;

	const queue = new PriorityQueue();
	queue.enqueue({ value: startPos, path: [] }, heur[startPos[0]][startPos[1]]);

	const visited = new Map<string, number>();
	visited.set(positionToString(startPos), 0);

	while (!queue.isEmpty()) {
		const { value, path } = queue.dequeue();

		if (positionToString(value) === positionToString(target)) {
			colorPathWithMoves(map, startPos, path);
			return path;
		}

		if (map[value[0]][value[1]] != CELL.START) map[value[0]][value[1]] = CELL.VISITED;

		for (const move of moves) {
			const next = [value[0] + move[0], value[1] + move[1]];

			if (next[0] < MIN || next[1] < MIN || next[0] > MAX_X || next[1] > MAX_Y) continue;
			let pathMove = [...path, move];
			if (
				visited.has(positionToString(next)) &&
				pathMove.length >= visited.get(positionToString(next))!
			)
				continue;
			if (map[next[0]][next[1]] == CELL.WALL) continue;

			visited.set(positionToString(next), pathMove.length);
			// mapDivs[next[0]][next[1]].classList.add('bg-blue-100');
			if (map[next[0]][next[1]] == CELL.EMPTY) map[next[0]][next[1]] = CELL.FRONTIER;
			queue.enqueue({ value: next, path: pathMove }, heur[next[0]][next[1]]);
		}
		await delay(delayMs);
	}
	return null;
}
