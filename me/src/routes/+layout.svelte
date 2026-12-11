<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.png';
	import { base } from '$app/paths';

	let { children } = $props();

	const nav = [
		{ href: '#work', label: 'Work' },
		{ href: '#papers', label: 'Papers' },
		{ href: '#about', label: 'About' },
		{ href: '#contact', label: 'Contact' }
	];
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<a class="skip" href="#main">Skip to content</a>

<header class="top">
	<div class="wrap bar">
		<a class="mark" href="{base}/">Bishoy Pramanik</a>
		<nav aria-label="Sections">
			{#each nav as n (n.href)}
				<a href="{base}/{n.href}">{n.label}</a>
			{/each}
		</nav>
	</div>
</header>

<main id="main">
	{@render children()}
</main>

<style>
	.skip {
		position: absolute;
		left: -999px;
		top: 8px;
		background: var(--ink);
		color: var(--paper);
		padding: 8px 12px;
		z-index: 100;
	}
	.skip:focus {
		left: 8px;
	}
	.top {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in srgb, var(--paper) 92%, transparent);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--line);
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		height: 62px;
	}
	.mark {
		font-size: 20px;
		font-style: italic;
		font-weight: 600;
		color: var(--ink);
		text-decoration: none;
		letter-spacing: -0.01em;
	}
	nav {
		display: flex;
		gap: 26px;
	}
	nav a {
		font-size: 17px;
		color: var(--ink-2);
		text-decoration: none;
		padding: 4px 0;
		border-bottom: 1.5px solid transparent;
	}
	nav a:hover {
		color: var(--ink);
		border-bottom-color: var(--brass);
	}
	@media (max-width: 560px) {
		.mark {
			font-size: 18px;
		}
		nav {
			gap: 14px;
		}
		nav a {
			font-size: 16px;
		}
	}
	@media (max-width: 400px) {
		nav a:nth-child(2) {
			display: none;
		}
	}
</style>
