<script lang="ts" module>
	// Drawn figures for featured projects. Deterministic (seeded) so they never change between builds.
	export type FigureKind = 'tandem' | 'bwave' | 'pheno' | 'ignite';

	function rng(seed: number) {
		return () => {
			seed |= 0;
			seed = (seed + 0x6d2b79f5) | 0;
			let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
			t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}
	const f = (n: number) => n.toFixed(1);

	// ---- TANDEM: ECG with detected beats, one flagged beat, a selected window
	function tandem() {
		const r = rng(7);
		const base = 140;
		const beats: number[] = [];
		let x = 40;
		while (x < 600) {
			beats.push(x);
			x += 72 + r() * 14;
		}
		let d = `M0 ${base}`;
		const peaks: [number, number][] = [];
		beats.forEach((bx, i) => {
			const amp = i === 4 ? 0.45 : 1; // beat 4 is the artifact
			d += ` L${f(bx - 22)} ${base} q5 -9 10 0 L${f(bx - 4)} ${base} l3 8 l5 ${f(-96 * amp)} l5 ${f(110 * amp)} l4 ${f(-22 * amp)}`;
			d += ` L${f(bx + 22)} ${base} q8 -16 16 0`;
			peaks.push([bx + 4, base + 8 - 96 * amp]);
		});
		d += ` L640 ${base}`;
		return { d, peaks, beats };
	}

	// ---- BWave: artery walls in speckle, diameter widening after cuff release
	function bwave() {
		const r = rng(21);
		const mid = 120;
		const diam = (x: number) => 64 + 22 / (1 + Math.exp(-(x - 300) / 40));
		const wob = (x: number) => Math.sin(x / 38) * 3;
		let top = '',
			bot = '';
		for (let x = 0; x <= 640; x += 8) {
			const dd = diam(x) / 2;
			top += `${x ? 'L' : 'M'}${x} ${f(mid - dd + wob(x))} `;
			bot += `${x ? 'L' : 'M'}${x} ${f(mid + dd + wob(x))} `;
		}
		const speck: [number, number, number][] = [];
		for (let i = 0; i < 520; i++) {
			const x = r() * 640;
			const dd = diam(x) / 2;
			const side = r() < 0.5 ? -1 : 1;
			const off = dd + 4 + Math.pow(r(), 1.6) * 60;
			speck.push([x, mid + side * off + wob(x), 0.6 + r() * 1.4]);
		}
		const meas = [60, 140, 220, 380, 460, 540].map((x) => ({
			x,
			y1: mid - diam(x) / 2 + wob(x),
			y2: mid + diam(x) / 2 + wob(x)
		}));
		return { top, bot, speck, meas };
	}

	// ---- Phenotyping: four clusters with hulls; one is SCI-only
	function hull(pts: [number, number][]) {
		const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
		const cross = (o: number[], a: number[], b: number[]) =>
			(a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
		const lo: [number, number][] = [],
			up: [number, number][] = [];
		for (const q of p) {
			while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
			lo.push(q);
		}
		for (const q of p.reverse()) {
			while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
			up.push(q);
		}
		return lo.slice(0, -1).concat(up.slice(0, -1));
	}
	function pheno() {
		const r = rng(5);
		const gauss = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r());
		const centers: [number, number, number, number][] = [
			[170, 150, 34, 24],
			[330, 95, 30, 20],
			[440, 170, 28, 22],
			[540, 90, 22, 18]
		];
		return centers.map(([cx, cy, sx, sy], k) => {
			const n = k === 0 ? 24 : 12;
			const pts: [number, number][] = Array.from({ length: n }, () => [cx + gauss() * sx, cy + gauss() * sy]);
			const h = hull(pts);
			return { k, pts, cx, cy, hull: 'M' + h.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L') + ' Z' };
		});
	}

	// ---- IGNITE: a hand-drawn "^" stroke, resampled points, sparkles
	function ignite() {
		const r = rng(11);
		const raw: [number, number][] = [];
		for (let t = 0; t <= 1; t += 0.02) {
			const x = 150 + t * 340;
			const y = 200 - (t < 0.5 ? t / 0.5 : (1 - t) / 0.5) * 150 + Math.sin(t * 19) * 3;
			raw.push([x, y]);
		}
		const d = 'M' + raw.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L');
		const dots = raw.filter((_, i) => i % 3 === 0);
		const sparks = Array.from({ length: 14 }, () => {
			const a = r() * Math.PI * 2,
				dist = 20 + r() * 70;
			return [320 + Math.cos(a) * dist, 52 + Math.sin(a) * dist * 0.7, 3 + r() * 6];
		});
		return { d, dots, sparks };
	}

	const T = tandem(),
		B = bwave(),
		P = pheno(),
		I = ignite();
</script>

<script lang="ts">
	let { kind }: { kind: FigureKind } = $props();
	const star = (x: number, y: number, s: number) =>
		`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`;
</script>

<svg viewBox="0 0 640 260" class="fig" role="img" aria-label="Illustration for {kind}">
	<defs>
		<pattern id="grid-{kind}" width="20" height="20" patternUnits="userSpaceOnUse">
			<path d="M20 0H0V20" fill="none" stroke="var(--line)" stroke-width="0.6" />
		</pattern>
	</defs>
	<rect width="640" height="260" fill="url(#grid-{kind})" opacity="0.7" />

	{#if kind === 'tandem'}
		<rect x={T.beats[5] - 30} y="16" width={T.beats[9] - T.beats[5]} height="200" fill="var(--moss)" opacity="0.12" />
		<text x={T.beats[5] - 24} y="34" class="note">best 60-second window</text>
		<rect x={T.beats[4] - 30} y="70" width="64" height="100" fill="none" stroke="var(--brass)" stroke-width="1.5" stroke-dasharray="4 4" rx="3" />
		<text x={T.beats[4] - 30} y="190" class="note brass">flagged beat</text>
		<path d={T.d} fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round" />
		{#each T.peaks as [px, py], i (i)}
			{#if i !== 4}<circle cx={px} cy={py - 9} r="3.2" fill="var(--moss)" />{/if}
		{/each}
		<line x1="0" y1="236" x2="640" y2="236" stroke="var(--ink-3)" stroke-width="0.8" />
		<text x="600" y="252" class="note" text-anchor="end">time →</text>
	{:else if kind === 'bwave'}
		{#each B.speck as [x, y, s], i (i)}
			<circle cx={x} cy={y} r={s} fill="var(--ink)" opacity="0.18" />
		{/each}
		<path d={B.top} fill="none" stroke="var(--ink)" stroke-width="3" />
		<path d={B.bot} fill="none" stroke="var(--ink)" stroke-width="3" />
		<line x1="300" y1="10" x2="300" y2="232" stroke="var(--ink-3)" stroke-dasharray="3 5" />
		<text x="306" y="24" class="note">cuff released</text>
		{#each B.meas as m (m.x)}
			<line x1={m.x} y1={m.y1 + 3} x2={m.x} y2={m.y2 - 3} stroke="var(--brass)" stroke-width="1.6" />
			<line x1={m.x - 5} y1={m.y1 + 3} x2={m.x + 5} y2={m.y1 + 3} stroke="var(--brass)" stroke-width="1.6" />
			<line x1={m.x - 5} y1={m.y2 - 3} x2={m.x + 5} y2={m.y2 - 3} stroke="var(--brass)" stroke-width="1.6" />
		{/each}
		<text x="20" y="250" class="note">baseline diameter</text>
		<text x="620" y="250" class="note brass" text-anchor="end">dilated (exaggerated for clarity)</text>
	{:else if kind === 'pheno'}
		{#each P as c (c.k)}
			<path d={c.hull} fill={c.k === 0 ? 'var(--brass)' : 'var(--moss)'} fill-opacity={c.k === 0 ? 0.16 : 0.07} stroke={c.k === 0 ? 'var(--brass)' : 'var(--moss)'} stroke-width="1.2" stroke-linejoin="round" />
			{#each c.pts as [x, y], j (j)}
				<circle cx={x} cy={y} r="3.6" fill={c.k === 0 ? 'var(--brass-ink)' : 'var(--moss)'} opacity="0.85" />
			{/each}
		{/each}
		<text x="110" y="232" class="note brass">SCI-only cluster, highest symptom scores</text>
		<line x1="40" y1="244" x2="620" y2="244" stroke="var(--ink-3)" stroke-width="0.8" />
		<text x="620" y="258" class="note" text-anchor="end">UMAP 1</text>
		<text x="14" y="20" class="note">UMAP 2</text>
	{:else}
		<path d={I.d} fill="none" stroke="var(--line)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
		<path d={I.d} fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round" />
		{#each I.dots as [x, y], i (i)}
			<circle cx={x} cy={y} r="3" fill="var(--moss)" />
		{/each}
		{#each I.sparks as [x, y, s], i (i)}
			<path d={star(x, y, s)} fill="var(--brass)" />
		{/each}
		<text x="620" y="236" class="note" text-anchor="end">stroke resampled to 64 points</text>
		<text x="380" y="40" class="note brass" font-size="18">Lumos</text>
	{/if}
</svg>

<style>
	.fig {
		display: block;
		width: 100%;
		height: auto;
		background: var(--card);
		border-radius: 4px;
	}
	.note {
		font-family: var(--serif);
		font-style: italic;
		font-size: 14px;
		fill: var(--ink-3);
	}
	.note.brass {
		fill: var(--brass-ink);
	}
</style>
