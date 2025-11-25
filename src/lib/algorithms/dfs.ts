import { CELL, moves as defaultMoves } from '$lib/constants';
import { delay, positionToString, colorPathWithMoves } from '$lib/utils';

export async function dfs(
	map: number[][],
	startPos: number[],
	target: number[],
	delayMs = 1,
	moves = defaultMoves
): Promise<number[][] | null> {
	if (!map[0]) return null;
	const MIN = 0;
	const MAX_X = map.length - 1;
	const MAX_Y = map[0].length - 1;

	const queue: Array<{ value: number[]; path: number[][] }> = [];
	const visited = new Set<string>();

	queue.push({ value: startPos, path: [] });
	visited.add(positionToString(startPos));

	while (queue.length > 0) {
		const { value, path } = queue.pop()!;

		if (positionToString(value) === positionToString(target)) {
			colorPathWithMoves(map, startPos, path);
			return path;
		}

		if (map[value[0]][value[1]] != CELL.START) map[value[0]][value[1]] = CELL.VISITED;

		for (const move of moves) {
			const next = [value[0] + move[0], value[1] + move[1]];

			if (next[0] < MIN || next[1] < MIN || next[0] > MAX_X || next[1] > MAX_Y) continue;
			if (visited.has(positionToString(next))) continue;
			if (map[next[0]][next[1]] == CELL.WALL) continue;

			visited.add(positionToString(next));
			// mapDivs[next[0]][next[1]].classList.add('bg-blue-100');
			if (map[next[0]][next[1]] == CELL.EMPTY) map[next[0]][next[1]] = CELL.FRONTIER;
			queue.push({ value: next, path: [...path, move] });
		}
		await delay(delayMs);
	}
	return null;
}
