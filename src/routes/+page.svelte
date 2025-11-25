<script lang="ts">
	import { browser } from '$app/environment';
	import { aStar } from '$lib/algorithms/astar';
	import { bfs } from '$lib/algorithms/bfs';
	import { dfs } from '$lib/algorithms/dfs';
	import { greedy } from '$lib/algorithms/greedy';
	import Link from '$lib/assets/icons/link.svelte';
	import Unlink from '$lib/assets/icons/unlink.svelte';
	import { CELL, movesWithDiagonals } from '$lib/constants';
	import { calcManhattan } from '$lib/utils';

	let delay: number = $state(1);
	let algo: number = $state(0);
	let map: number[][] = $state([]);
	let mapButtons: HTMLButtonElement[][] = [];
	let isSquare = $state(true);
	let sizeX = $state(30);
	let sizeYtemp = $state(30);
	let sizeY = $derived(isSquare ? sizeX : sizeYtemp);

	let mouseDown = false;
	let diagonals = $state(false);

	let startPos: number[] = $state([]); // will be -1
	let endPos: number[] = $state([]); // will be -2

	function setupMap() {
		startPos = [Math.floor((Math.random() * sizeX) / 3), Math.floor((Math.random() * sizeY) / 3)];
		endPos = [
			Math.floor(sizeX / 2) + Math.floor(Math.random() * (sizeX / 2)),
			Math.floor(sizeY / 2) + Math.floor(Math.random() * (sizeY / 2))
		];
		map = [];
		for (let i = 0; i < sizeX; i++) {
			let arrayRow: number[] = [];
			for (let j = 0; j < sizeY; j++) {
				arrayRow.push(CELL.EMPTY);
			}
			map.push(arrayRow);
		}
		map[startPos[0]][startPos[1]] = CELL.START;
		map[endPos[0]][endPos[1]] = CELL.TARGET;
	}

	function clearMap(map: number[][], clearWall = false) {
		for (let i = 0; i < map.length; i++) {
			for (let j = 0; j < map[i].length; j++) {
				const value = map[i][j];
				if (
					value == CELL.FRONTIER ||
					value == CELL.PATH ||
					value == CELL.VISITED ||
					(value == CELL.WALL && clearWall)
				)
					map[i][j] = 0;
			}
		}
	}

	if (browser) {
		setupMap();
	}

	function bindMatrix(node: HTMLButtonElement, params: { r: number; c: number }) {
		const { r, c } = params;
		if (!mapButtons[r]) mapButtons[r] = [];
		mapButtons[r][c] = node as HTMLButtonElement;
	}

	function paint(i: number, j: number, b: number) {
		if (map[i][j] < 0) return;
		if (b == 0 || b == 1) map[i][j] = CELL.WALL;
		else if (b == 2) map[i][j] = CELL.EMPTY;
	}

	const handleMouseDown = (i: number, j: number, e: MouseEvent) => {
		mouseDown = true;
		paint(i, j, e.button);
	};

	const handleMouseEnter = (i: number, j: number, e: MouseEvent) => {
		if (mouseDown) paint(i, j, e.buttons);
	};

	function startAlgorithm() {
		clearMap(map);
		switch (algo) {
			case 0:
				if (diagonals) bfs(map, startPos, endPos, delay, movesWithDiagonals);
				else bfs(map, startPos, endPos, delay);
				break;
			case 1:
				if (diagonals) dfs(map, startPos, endPos, delay, movesWithDiagonals);
				else dfs(map, startPos, endPos, delay);
				break;
			case 2:
				if (diagonals) greedy(map, startPos, endPos, delay, movesWithDiagonals);
				else greedy(map, startPos, endPos, delay);
				break;
			case 3:
				if (diagonals) aStar(map, startPos, endPos, delay, movesWithDiagonals);
				else aStar(map, startPos, endPos, delay);
				break;
		}
	}
</script>

<svelte:window
	onmouseup={() => (mouseDown = false)}
	oncontextmenu={(e) => {
		e.preventDefault();
	}}
/>

<div class="flex h-40 shrink-0 justify-center pt-2">
	<div class="flex w-2/3 max-w-[2000px] min-w-[900px] justify-evenly rounded-2xl bg-gray-300 p-3">
		<div class="flex flex-col justify-center">
			<button class="btn py-8 text-2xl font-bold" onclick={startAlgorithm}>
				FIND<br />PATH!
			</button>
		</div>
		<div class="divider divider-horizontal"></div>
		<div class="flex flex-col items-center justify-center gap-2">
			<div class="badge badge-soft badge-primary">Algorithm</div>
			<select class="select select-info" bind:value={algo}>
				<option selected value={0}>BFS</option>
				<option value={1}>DFS</option>
				<option value={2}>GREEDY</option>
				<option value={3}>A*</option>
			</select>
			<label for="diagonals"
				><span>Diagonals</span>
				<input
					type="checkbox"
					name="diagonals"
					bind:checked={diagonals}
					class="toggle toggle-primary"
				/>
			</label>
		</div>
		<div class="divider divider-horizontal"></div>
		<div class="flex flex-col items-center justify-start gap-2 pt-2.5">
			<div class="mb-4 badge badge-soft badge-primary">Heuristic</div>
			<input
				type="checkbox"
				name="diagonals"
				class="toggle toggle-primary"
				onchange={(e) => {
					if (!e.currentTarget.checked) {
						for (let i = 0; i < map.length; i++) {
							for (let j = 0; j < map[i].length; j++) {
								mapButtons[i][j].innerText = '';
							}
						}
					} else {
						let man = calcManhattan(map, endPos)!;

						for (let i = 0; i < map.length; i++) {
							for (let j = 0; j < map[i].length; j++) {
								mapButtons[i][j].innerText = man[i][j].toString();
							}
						}
					}
				}}
			/>
		</div>
		<div class="divider divider-horizontal"></div>
		<div class="flex flex-col items-center justify-center gap-2">
			<div class="badge badge-soft badge-primary">Matrix size</div>
			<div class="flex items-center justify-center gap-1">
				<div class="flex w-20 flex-col items-center justify-center">
					<div class="flex items-end">
						<input
							type="text"
							name=""
							id=""
							class="input pr-6 text-right text-xl"
							bind:value={sizeX}
						/>
						<span class="z-10 -ml-5">px</span>
					</div>
					{#if isSquare}
						<div class="flex items-end">
							<input
								type="text"
								name=""
								id=""
								class="input pr-6 text-right text-xl"
								disabled
								bind:value={sizeX}
							/>
							<span class="z-10 -ml-5">px</span>
						</div>
					{:else}
						<div class="flex items-end">
							<input
								type="text"
								name=""
								id=""
								class="input pr-6 text-right text-xl"
								bind:value={sizeYtemp}
							/>
							<span class="z-10 -ml-5">px</span>
						</div>
					{/if}
				</div>
				<label class="swap swap-rotate">
					<input type="checkbox" hidden bind:checked={isSquare} />
					<Link />
					<Unlink />
				</label>
			</div>
		</div>
		<div class="divider divider-horizontal"></div>
		<div class="flex flex-col items-center justify-center gap-2">
			<button class="btn" onclick={() => setupMap()}>Regenerate Map</button>
			<div class="flex gap-2">
				<button class="btn" onclick={() => clearMap(map)}>Clear Map</button>
				<button
					class="btn"
					onclick={() => {
						clearMap(map, true);
					}}
				>
					Reset Map</button
				>
			</div>
		</div>
	</div>
</div>
<div class="box-border flex-1 overflow-hidden p-2">
	<div class="hide-scrollbar box-border h-full w-full overflow-auto rounded-md bg-white">
		<div class="flex min-h-full flex-row items-center justify-center">
			{#key map}
				{#each map as rowMap, i}
					<div class="flex flex-col">
						{#each rowMap as tile, j}
							<button
								aria-label="tile"
								onmousedown={(e) => handleMouseDown(i, j, e)}
								onmouseenter={(e) => handleMouseEnter(i, j, e)}
								use:bindMatrix={{ r: i, c: j }}
								id="{i}-{j}"
								class="box-border flex h-5 w-5 border border-gray-200 text-black"
								class:bg-cell-start={tile == CELL.START}
								class:bg-cell-target={tile == CELL.TARGET}
								class:bg-cell-wall={tile == CELL.WALL}
								class:bg-cell-path={tile == CELL.PATH}
								class:bg-cell-frontier={tile == CELL.FRONTIER}
								class:bg-cell-visited={tile == CELL.VISITED}
							></button>
						{/each}
					</div>
				{/each}
			{/key}
		</div>
	</div>
</div>
<div class="order-3 flex h-40"></div>

<style>
	@reference "tailwindcss";

	.bg-cell-start {
		@apply bg-green-800;
	}
	.bg-cell-target {
		@apply bg-red-500;
	}
	.bg-cell-wall {
		background: #000;
	}
	.bg-cell-frontier {
		@apply bg-orange-300 opacity-40;
	}
	.bg-cell-visited {
		@apply bg-orange-600 opacity-50;
	}
	.bg-cell-path {
		@apply bg-green-300;
	}

	/* .bg-cell-start.plasma {
		background: #0d0887;
	}

	.bg-cell-target.plasma {
		background: #f0f921;
	}

	.bg-cell-wall.plasma {
		background: #000;
	}

	.bg-cell-frontier.plasma {
		background: #bd3786;
	}

	.bg-cell-visited.plasma {
		background: #7201a8;
	}

	.bg-cell-path.plasma {
		background: #ed7953;
	}

	.bg-cell-start.viridis {
		background: #440154;
	}
	.bg-cell-target.viridis {
		background: #fde724;
	}
	.bg-cell-wall.viridis {
		background: #000;
	}
	.bg-cell-frontier.viridis {
		background: #26828e;
	}
	.bg-cell-visited.viridis {
		background: #3e4a89;
	}
	.bg-cell-path.viridis {
		background: #35b779;
	} */
</style>
