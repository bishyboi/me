<script lang="ts">
	import { base } from '$app/paths';
	import type { Area } from '$lib/types';
	import { projects } from '$lib/data/projects';
	import { publications } from '$lib/data/publications';
	import { skillGroups, spokenLanguages } from '$lib/data/skills';
	import { areaInfo, contact } from '$lib/data/meta';
	import Figure from '$lib/components/Figure.svelte';

	const featured = projects.filter((p) => p.figure);

	let filter = $state<Area | 'all'>('all');
	const filters: (Area | 'all')[] = ['all', 'research', 'software', 'hardware'];
	let listed = $derived(filter === 'all' ? projects : projects.filter((p) => p.areas.includes(filter as Area)));
	const firstYear = (d: string) => d.match(/\d{4}/)?.[0] ?? d;
</script>

<svelte:head>
	<title>Bishoy Pramanik, data scientist and software engineer</title>
</svelte:head>

<!-- Hero -->
<section class="hero wrap">
	<svg class="trace" viewBox="0 0 1120 60" preserveAspectRatio="none" aria-hidden="true">
		<path d="M0 36 H380 l10 -5 l10 5 H450 l7 6 l12 -38 l12 48 l8 -16 H560 l12 -8 l14 8 H1120" />
	</svg>
	<div class="hero-grid">
		<div>
			<h1>Bishoy Pramanik</h1>
			<p class="lede">
				Data scientist and software engineer. I build analysis software for cardiovascular and autonomic
				research at Mayo Clinic, and I like projects where signal processing, machine learning and clinical
				questions overlap.
			</p>
			<div class="ctas">
				<a class="btn primary" href="#work">See selected work</a>
				<a class="btn" href="mailto:{contact.email}">Email me</a>
			</div>
		</div>
		<aside class="margin">
			<p><em>Now</em> Associate Data Science Analyst at Mayo Clinic, {contact.location}</p>
			<p><em>Before</em> Computer science at the University of Florida</p>
			<p><em>Published</em> {publications.length} first-author papers on spinal cord injury</p>
		</aside>
	</div>
</section>

<!-- Selected work -->
<section id="work" class="wrap section">
	<h2 class="label">Selected work</h2>
	{#each featured as p, i (p.id)}
		<article class="feature">
			<div class="f-text">
				<p class="f-kicker">{p.areas.map((a) => areaInfo[a].label).join(' and ')}, {p.date}</p>
				<h3><a href="{base}/projects/{p.id}">{p.short}</a></h3>
				<p class="f-stand">{p.tagline}</p>
				<p class="f-result">{p.highlights[0]}</p>
				<a class="link more" href="{base}/projects/{p.id}">Read about {p.short}</a>
			</div>
			<figure class="f-fig">
				<a href="{base}/projects/{p.id}" tabindex="-1" aria-hidden="true"><Figure kind={p.figure!.kind} /></a>
				<figcaption><span>Fig. {i + 1}</span> {p.figure!.caption}</figcaption>
			</figure>
		</article>
	{/each}
</section>

<!-- Index of all projects -->
<section id="index" class="wrap section">
	<h2 class="label">All {projects.length} projects</h2>
	<div class="filters" role="group" aria-label="Filter projects">
		{#each filters as fl (fl)}
			<button class:on={filter === fl} aria-pressed={filter === fl} onclick={() => (filter = fl)}>
				{fl === 'all' ? 'Everything' : areaInfo[fl].label}
			</button>
		{/each}
	</div>
	<ol class="index">
		{#each listed as p (p.id)}
			<li>
				<a href="{base}/projects/{p.id}">
					<span class="i-year">{firstYear(p.date)}</span>
					<span class="i-main">
						<span class="i-name">{p.short}</span>
						<span class="i-tag">{p.tagline}</span>
					</span>
					<span class="i-area">{areaInfo[p.areas[0]].label}</span>
				</a>
			</li>
		{/each}
	</ol>
</section>

<!-- Papers -->
<section id="papers" class="wrap section">
	<h2 class="label">Papers</h2>
	<ol class="papers">
		{#each publications as pub (pub.url)}
			<li>
				<p class="p-meta"><em>{pub.venue}</em>, {pub.year}<span class="p-status">{pub.status}</span></p>
				<h3><a class="link" href={pub.url} target="_blank" rel="noopener noreferrer">{pub.title}</a></h3>
				<p class="p-authors">
					{#each pub.authors as a, j (a)}{#if a === pub.me}<strong>{a}</strong>{:else}{a}{/if}{j < pub.authors.length - 1 ? ', ' : ''}{/each}
				</p>
			</li>
		{/each}
	</ol>
</section>

<!-- About -->
<section id="about" class="wrap section">
	<h2 class="label">About</h2>
	<div class="about-grid">
		<div class="prose">
			<p>
				I came to computer science through biomedical research. At Mayo Clinic I started as an intern writing a
				parser for the lab's instrument files, and that turned into the tools the lab now uses to analyze its
				autonomic studies. The pattern I keep coming back to is the same: take a slow, manual process, make it
				fast, and make every number traceable back to where it came from.
			</p>
			<p>
				Outside research I build things for the joy of it: a gesture-controlled spell caster, a rolling BB-8,
				a talking droid. I also study languages: I speak French, get by in Spanish, and I'm learning
				Arabic.
			</p>
		</div>
		<aside class="skills">
			{#each skillGroups as g (g.label)}
				<div class="sk">
					<h3>{g.label}</h3>
					<p>
						{#each g.items as it, j (it.name)}{#if it.core}<strong>{it.name}</strong>{:else}{it.name}{/if}{j < g.items.length - 1 ? ', ' : ''}{/each}
					</p>
				</div>
			{/each}
			<div class="sk">
				<h3>Spoken languages</h3>
				<p>
					{#each spokenLanguages as l, j (l.name)}{l.name} <em>{l.level}</em>{j < spokenLanguages.length - 1 ? ', ' : ''}{/each}
				</p>
			</div>
		</aside>
	</div>
</section>

<!-- Contact -->
<section id="contact" class="contact">
	<div class="wrap">
		<p class="c-lead">The quickest way to reach me is email.</p>
		<a class="c-email" href="mailto:{contact.email}">{contact.email}</a>
		<p class="c-links">
			<a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
			<a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
		</p>
		<p class="colophon">© 2026 Bishoy Pramanik. Set in Newsreader. Figures drawn in code.</p>
	</div>
</section>

<style>
	/* ---------- Hero ---------- */
	.hero {
		padding-top: 40px;
		padding-bottom: 72px;
	}
	.trace {
		display: block;
		width: 100%;
		height: 48px;
		margin-bottom: 36px;
	}
	.trace path {
		fill: none;
		stroke: var(--brass);
		stroke-width: 1.8;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
		stroke-dasharray: 1600;
		stroke-dashoffset: 1600;
		animation: draw 2s 0.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
	}
	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}
	.hero-grid {
		display: grid;
		gap: 40px;
	}
	h1 {
		font-size: clamp(46px, 7.2vw, 92px);
		line-height: 1;
		font-weight: 350;
		letter-spacing: -0.03em;
		font-variation-settings: 'opsz' 72;
	}
	.lede {
		font-size: 22px;
		line-height: 1.55;
		color: var(--ink-2);
		max-width: 40ch;
		margin-top: 22px;
		text-wrap: pretty;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 30px;
	}
	.margin {
		display: flex;
		flex-direction: column;
		gap: 14px;
		font-size: 16.5px;
		line-height: 1.45;
		color: var(--ink-2);
		border-left: 1px solid var(--line);
		padding-left: 20px;
		align-self: end;
	}
	.margin em {
		display: block;
		color: var(--brass-ink);
	}
	@media (min-width: 900px) {
		.hero-grid {
			grid-template-columns: 1fr var(--margin-col);
			gap: 64px;
		}
	}

	/* ---------- Sections ---------- */
	.section {
		padding-top: 32px;
		padding-bottom: 72px;
	}

	/* ---------- Selected work ---------- */
	.feature {
		display: grid;
		gap: 28px;
		padding: 40px 0;
		border-bottom: 1px solid var(--line);
	}
	.feature:last-child {
		border-bottom: none;
	}
	@media (min-width: 900px) {
		.feature {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			gap: 56px;
			align-items: start;
		}
	}
	.f-kicker {
		font-size: 16px;
		font-style: italic;
		color: var(--moss);
		margin-bottom: 8px;
	}
	h3 {
		font-weight: 500;
	}
	.f-text h3 {
		font-size: 38px;
		font-weight: 400;
		line-height: 1.05;
		letter-spacing: -0.02em;
		font-variation-settings: 'opsz' 72;
	}
	.f-text h3 a {
		text-decoration: none;
	}
	.f-text h3 a:hover {
		color: var(--brass-ink);
	}
	.f-stand {
		font-size: 20px;
		font-style: italic;
		line-height: 1.45;
		color: var(--ink);
		margin-top: 12px;
		max-width: 40ch;
	}
	.f-result {
		font-size: 17.5px;
		line-height: 1.6;
		color: var(--ink-2);
		margin: 18px 0 20px;
		max-width: 46ch;
	}
	.more {
		font-size: 18px;
	}
	.f-fig figcaption {
		font-size: 15.5px;
		line-height: 1.5;
		color: var(--ink-3);
		margin-top: 12px;
		max-width: 60ch;
	}
	.f-fig figcaption span {
		font-style: italic;
		color: var(--ink);
		margin-right: 4px;
	}
	.f-fig a {
		display: block;
		box-shadow: 0 1px 0 var(--line), 0 18px 30px -24px rgba(28, 36, 32, 0.45);
		transition: transform 0.2s;
	}
	.f-fig a:hover {
		transform: translateY(-2px);
	}

	/* ---------- Index ---------- */
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 22px 0 10px;
	}
	.filters button {
		font: 400 16px/1 var(--serif);
		padding: 7px 14px 8px;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: transparent;
		color: var(--ink-2);
		cursor: pointer;
	}
	.filters button:hover {
		border-color: var(--ink-3);
	}
	.filters button.on {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--paper);
		font-style: italic;
	}
	.index {
		list-style: none;
	}
	.index li {
		border-bottom: 1px solid var(--line);
	}
	.index a {
		display: grid;
		grid-template-columns: 70px 1fr auto;
		gap: 20px;
		align-items: baseline;
		padding: 16px 8px;
		margin: 0 -8px;
		text-decoration: none;
		border-radius: 3px;
		transition: background 0.12s;
	}
	.index a:hover {
		background: var(--card);
	}
	.index a:hover .i-name {
		text-decoration: underline;
		text-decoration-color: var(--brass);
		text-underline-offset: 4px;
	}
	.i-year {
		font-style: italic;
		color: var(--ink-3);
		font-size: 17px;
	}
	.i-main {
		display: flex;
		flex-wrap: wrap;
		column-gap: 14px;
		align-items: baseline;
	}
	.i-name {
		font-size: 21px;
		font-weight: 500;
		color: var(--ink);
	}
	.i-tag {
		font-size: 16.5px;
		color: var(--ink-3);
		line-height: 1.45;
	}
	.i-area {
		font-size: 15px;
		font-style: italic;
		color: var(--moss);
	}
	@media (max-width: 640px) {
		.index a {
			grid-template-columns: 52px 1fr;
		}
		.i-area {
			display: none;
		}
	}

	/* ---------- Papers ---------- */
	.papers {
		list-style: none;
		max-width: 820px;
	}
	.papers li {
		padding: 26px 0;
		border-bottom: 1px solid var(--line);
	}
	.p-meta {
		font-size: 17px;
		color: var(--ink-3);
		margin-bottom: 6px;
	}
	.p-meta em {
		color: var(--moss);
	}
	.p-status {
		font-size: 14px;
		font-style: italic;
		margin-left: 12px;
		padding: 1px 9px 2px;
		border: 1px solid var(--line);
		border-radius: 999px;
	}
	.papers h3 {
		font-size: 24px;
		line-height: 1.3;
		text-wrap: pretty;
	}
	.p-authors {
		font-size: 16.5px;
		color: var(--ink-3);
		margin-top: 8px;
	}
	.p-authors strong {
		color: var(--ink);
		font-weight: 600;
	}

	/* ---------- About ---------- */
	.about-grid {
		display: grid;
		gap: 40px;
		margin-top: 28px;
	}
	@media (min-width: 900px) {
		.about-grid {
			grid-template-columns: minmax(0, var(--measure)) minmax(0, 1fr);
			gap: 72px;
		}
	}
	.prose p {
		font-size: 21px;
		line-height: 1.6;
		color: var(--ink-2);
		margin-bottom: 20px;
		text-wrap: pretty;
	}
	.skills {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.sk h3 {
		font-size: 16px;
		font-style: italic;
		color: var(--brass-ink);
		margin-bottom: 2px;
	}
	.sk p {
		font-size: 17px;
		line-height: 1.55;
		color: var(--ink-2);
	}
	.sk strong {
		color: var(--ink);
		font-weight: 600;
	}
	.sk em {
		color: var(--ink-3);
	}

	/* ---------- Contact ---------- */
	.contact {
		background: var(--green);
		color: var(--paper);
		padding: 88px 0 40px;
		margin-top: 40px;
	}
	.c-lead {
		font-size: 22px;
		font-style: italic;
		color: color-mix(in srgb, var(--paper) 75%, transparent);
	}
	.c-email {
		display: inline-block;
		font-size: clamp(30px, 5.4vw, 60px);
		line-height: 1.15;
		letter-spacing: -0.02em;
		color: var(--paper);
		text-decoration: underline;
		text-decoration-color: var(--brass);
		text-decoration-thickness: 2px;
		text-underline-offset: 10px;
		margin: 10px 0 28px;
		word-break: break-word;
	}
	.c-email:hover {
		color: #e9d6a6;
	}
	.c-links {
		display: flex;
		gap: 28px;
		font-size: 20px;
	}
	.c-links a {
		color: var(--paper);
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--paper) 35%, transparent);
		text-underline-offset: 5px;
	}
	.c-links a:hover {
		text-decoration-color: var(--brass);
	}
	.colophon {
		margin-top: 88px;
		padding-top: 20px;
		border-top: 1px solid rgba(244, 241, 234, 0.18);
		font-size: 15px;
		font-style: italic;
		color: color-mix(in srgb, var(--paper) 60%, transparent);
	}
</style>
