<script lang="ts">
	import { base } from '$app/paths';
	import { areaInfo } from '$lib/data/meta';
	import { publications } from '$lib/data/publications';
	import Figure from '$lib/components/Figure.svelte';

	let { data } = $props();
	let p = $derived(data.project);
	let papers = $derived(publications.filter((x) => x.projectId === p.id));
	let paragraphs = $derived(p.longDesc.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean));
</script>

<svelte:head>
	<title>{p.short}, by Bishoy Pramanik</title>
	<meta name="description" content={p.tagline} />
</svelte:head>

<article class="wrap page">
	<a class="back link" href="{base}/#index">All projects</a>

	<header class="head">
		<p class="kicker">{p.areas.map((a) => areaInfo[a].label).join(' and ')}, {p.date}</p>
		<h1>{p.name}</h1>
		<p class="stand">{p.tagline}</p>
		{#if p.links.length}
			<div class="links">
				{#each p.links as l, i (l.url + i)}
					<a class="btn" class:primary={i === 0} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
				{/each}
			</div>
		{/if}
	</header>

	<div class="grid">
		<div class="main">
			{#if p.note}<p class="note">{p.note}</p>{/if}

			{#if p.figure}
				<figure class="fig">
					<Figure kind={p.figure.kind} />
					<figcaption><span>Fig. {data.figNo}</span> {p.figure.caption}</figcaption>
				</figure>
			{/if}

			{#if p.pipeline?.length}
				<section>
					<h2 class="label">How it works</h2>
					<ol class="steps">
						{#each p.pipeline as step (step)}<li>{step}</li>{/each}
					</ol>
				</section>
			{/if}

			<section>
				<h2 class="label">What came of it</h2>
				<div class="highlights">
					{#each p.highlights as h (h)}<p>{h}</p>{/each}
				</div>
			</section>

			<section>
				<h2 class="label">The full story</h2>
				<div class="story">
					{#each paragraphs as para, i (i)}<p>{para}</p>{/each}
				</div>
			</section>
		</div>

		<aside class="side">
			{#if p.metrics?.length}
				<div class="numbers">
					<p class="side-h">In numbers</p>
					<dl>
						{#each p.metrics as m (m.label)}
							<div><dt>{m.value}</dt><dd>{m.label}</dd></div>
						{/each}
					</dl>
				</div>
			{/if}
			<dl class="facts">
				{#if p.role}<div><dt>Role</dt><dd>{p.role}</dd></div>{/if}
				<div><dt>When</dt><dd>{p.date}</dd></div>
				<div><dt>Status</dt><dd>{p.status}</dd></div>
				<div><dt>Built with</dt><dd>{p.stack.join(', ')}</dd></div>
				{#if papers.length}
					<div>
						<dt>Papers</dt>
						<dd>
							{#each papers as pub (pub.url)}
								<a class="link" href={pub.url} target="_blank" rel="noopener noreferrer">{pub.venue}, {pub.year}</a><br />
							{/each}
						</dd>
					</div>
				{/if}
			</dl>
		</aside>
	</div>

	<nav class="pager" aria-label="More projects">
		<a href="{base}/projects/{data.prev.id}"><span>Previous</span>{data.prev.short}</a>
		<a class="nx" href="{base}/projects/{data.next.id}"><span>Next</span>{data.next.short}</a>
	</nav>
</article>

<style>
	.page {
		padding-top: 36px;
		padding-bottom: 80px;
	}
	.back {
		font-size: 17px;
		font-style: italic;
	}
	.head {
		margin: 36px 0 48px;
		max-width: 900px;
	}
	.kicker {
		font-size: 17px;
		font-style: italic;
		color: var(--moss);
		margin-bottom: 12px;
	}
	h1 {
		font-size: clamp(36px, 5vw, 60px);
		line-height: 1.05;
		font-weight: 350;
		letter-spacing: -0.022em;
		text-wrap: balance;
		font-variation-settings: 'opsz' 72;
	}
	.stand {
		font-size: 23px;
		line-height: 1.45;
		font-style: italic;
		color: var(--ink-2);
		margin-top: 18px;
		max-width: 44ch;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 26px;
	}

	.grid {
		display: grid;
		gap: 40px;
		border-top: 1px solid var(--line);
		padding-top: 40px;
	}
	@media (min-width: 900px) {
		.grid {
			grid-template-columns: minmax(0, 1fr) var(--margin-col);
			gap: 64px;
		}
		.side {
			position: sticky;
			top: 96px;
			align-self: start;
		}
	}
	.main {
		display: flex;
		flex-direction: column;
		gap: 48px;
		min-width: 0;
	}
	.main section {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.note {
		font-size: 16.5px;
		font-style: italic;
		color: var(--ink-3);
		max-width: var(--measure);
	}

	.fig figcaption {
		font-size: 15.5px;
		line-height: 1.5;
		color: var(--ink-3);
		margin-top: 12px;
		max-width: 64ch;
	}
	.fig figcaption span {
		font-style: italic;
		color: var(--ink);
		margin-right: 4px;
	}

	/* How it works: plain ordered list with small hanging numerals */
	.steps {
		list-style: none;
		counter-reset: s;
		max-width: var(--measure);
		border-top: 1px solid var(--line);
	}
	.steps li {
		counter-increment: s;
		display: grid;
		grid-template-columns: 36px 1fr;
		padding: 10px 0 11px;
		border-bottom: 1px solid var(--line);
		color: var(--ink);
	}
	.steps li::before {
		content: counter(s);
		color: var(--ink-3);
		font-variant-numeric: oldstyle-nums;
	}

	/* Highlights: short paragraphs, no markers */
	.highlights {
		display: flex;
		flex-direction: column;
		gap: 14px;
		max-width: var(--measure);
		color: var(--ink-2);
	}
	.highlights p {
		text-wrap: pretty;
	}

	.story {
		max-width: var(--measure);
		display: flex;
		flex-direction: column;
		gap: 18px;
		color: var(--ink-2);
		line-height: 1.7;
		hyphens: auto;
	}
	.story p:first-child::first-letter {
		float: left;
		font-size: 4.2em;
		line-height: 0.82;
		font-weight: 500;
		color: var(--moss);
		padding: 8px 10px 0 0;
	}

	.side {
		display: flex;
		flex-direction: column;
		gap: 32px;
		border-left: 1px solid var(--line);
		padding-left: 22px;
	}
	.side-h {
		font-size: 15px;
		font-style: italic;
		color: var(--ink-3);
		margin-bottom: 6px;
	}
	.numbers dl > div {
		padding: 10px 0;
		border-bottom: 1px solid var(--line);
	}
	.numbers dl > div:first-child {
		border-top: 1px solid var(--line);
	}
	.numbers dt {
		font-size: 19px;
		color: var(--ink);
		font-variant-numeric: lining-nums tabular-nums;
	}
	.numbers dd {
		font-size: 15px;
		line-height: 1.4;
		color: var(--ink-3);
		margin-top: 1px;
	}
	.facts {
		display: flex;
		flex-direction: column;
		gap: 16px;
		font-size: 16.5px;
		line-height: 1.45;
	}
	.facts dt {
		font-size: 15px;
		font-style: italic;
		color: var(--ink-3);
	}
	.facts dd {
		color: var(--ink-2);
	}

	.pager {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 20px;
		margin-top: 72px;
		padding-top: 24px;
		border-top: 1px solid var(--ink);
	}
	.pager a {
		display: flex;
		flex-direction: column;
		font-size: 24px;
		text-decoration: none;
		color: var(--ink);
	}
	.pager a:hover {
		color: var(--brass-ink);
	}
	.pager span {
		font-size: 16px;
		font-style: italic;
		color: var(--ink-3);
	}
	.pager .nx {
		text-align: right;
	}
</style>
