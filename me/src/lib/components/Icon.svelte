<script lang="ts" module>
	// Small hand-drawn stroke icon set (24×24). Add a name + markup to extend.
	export const icons = {
		user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/>',
		folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>',
		book: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z"/>',
		layers: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/>',
		mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
		search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
		close: '<path d="M6 6l12 12M18 6 6 18"/>',
		expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
		shrink: '<path d="M4 14h6v6M20 10h-6V4M10 14l-7 7M14 10l7-7"/>',
		external: '<path d="M7 17 17 7M8 7h9v9"/>',
		pin: '<path d="M12 21s7-6.1 7-11.2A7 7 0 0 0 5 9.8C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.5"/>',
		copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
		check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
		code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
		linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13c0-1.6 1-2.6 2.4-2.6S17 11.4 17 13v3"/>',
		file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/>',
		play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
		chevron: '<path d="m9 6 6 6-6 6"/>',
		// project glyphs
		pulse: '<path d="M2.5 12.5h4l2-5 3.5 11 2.5-8 1.5 2h5.5"/>',
		artery: '<path d="M2.5 8c3-2.2 6 2.2 9.5 0s6.5-2.2 9.5 0M2.5 16c3-2.2 6 2.2 9.5 0s6.5-2.2 9.5 0"/><path d="M7 10.6v2.8M12 10.6v2.8M17 10.6v2.8" stroke-dasharray="1 2"/>',
		scatter: '<circle cx="6" cy="16" r="1.6"/><circle cx="9" cy="18.5" r="1.6"/><circle cx="8.5" cy="13.5" r="1.6"/><circle cx="16" cy="7" r="1.6"/><circle cx="18.5" cy="9.5" r="1.6"/><circle cx="14.5" cy="10" r="1.6"/><path d="M3 3v18h18"/>',
		graph: '<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.4 7.6l7.1-1.2M7.3 9.2l3.5 6.6M16.8 8.2l-3.6 7.6"/>',
		wand: '<path d="m4 20 11-11M13 7l2-2 4 4-2 2M18 2.5v2M21.5 6h-2M6 3l.5 1.5L8 5l-1.5.5L6 7l-.5-1.5L4 5l1.5-.5z"/>',
		pen: '<path d="M4 20l1-4.5L16 4.5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M14 6.5l3 3M4 20h7"/>',
		dna: '<path d="M7 3c0 5 10 6.5 10 12 0 3-2 4.5-2 6M17 3c0 5-10 6.5-10 12 0 3 2 4.5 2 6"/><path d="M8.5 6.5h7M8.5 17.5h7"/>',
		waves: '<path d="M2.5 9c1.6-3 3.2 3 4.8 0s3.2-5 4.8 0 3.2 3 4.8 0 2.4-1.5 4.6 0"/><path d="M2.5 16c1.6-2 3.2 2 4.8 0s3.2-3 4.8 0 3.2 2 4.8 0 2.4-1 4.6 0"/>',
		users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2 .8 3.5 2.8 3.5 5.6"/>',
		bird: '<path d="M3 15.5c3.5.5 6.5-1 8.5-5 1.5 2.5 4.5 4 9.5 3.5-2.5 3.5-6.5 6-11 6-2.8 0-5.3-1.7-7-4.5z"/><path d="M11.5 10.5 9 4l5.5 5"/>',
		sphere: '<circle cx="12" cy="15" r="6.5"/><path d="M7.5 7.5a4.5 4.5 0 0 1 9 0z"/><circle cx="12" cy="15" r="2.2"/>',
		chat: '<path d="M4 5h16v11H10l-6 4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>',
		zap: '<path d="M13 2.5 5 14h6l-1 7.5 8-11.5h-6z"/>'
	} as const;

	export type IconName = keyof typeof icons;
</script>

<script lang="ts">
	let {
		name,
		size = 18,
		stroke = 1.75,
		label
	}: { name: IconName; size?: number; stroke?: number; label?: string } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={stroke}
	stroke-linecap="round"
	stroke-linejoin="round"
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
	style="flex-shrink:0"
>
	{@html icons[name]}
</svg>
