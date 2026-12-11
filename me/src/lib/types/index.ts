import type { IconName } from '$lib/components/Icon.svelte';
import type { FigureKind } from '$lib/components/Figure.svelte';

export type WinId = 'about' | 'projects' | 'publications' | 'skills' | 'contact';

export interface WinState {
	open: boolean;
	z: number;
	x: number;
	y: number;
}

export type Area = 'research' | 'software' | 'hardware';

export interface Metric {
	value: string; // shown large, e.g. "2.5 days → 5 min"
	label: string; // what the number means
}

export interface Project {
	id: string;
	short: string; // name on cards, taskbar, desktop icons
	name: string; // full title in the detail window
	tagline: string; // one plain sentence: what it does
	icon: IconName;
	areas: Area[]; // first entry sets the color; all entries count for filters
	featured?: boolean;
	pinned?: boolean; // also shown as a desktop shortcut
	status: string;
	statusTone: 'active' | 'done' | 'published';
	date: string;
	role?: string;
	metrics?: Metric[]; // up to 3 headline numbers
	pipeline?: string[]; // ordered steps, drawn as a flow diagram
	highlights: string[]; // short scannable results
	stack: string[];
	note?: string; // caveat shown under the header
	longDesc: string; // full write-up, collapsed by default
	links: { label: string; url: string }[];
	figure?: { kind: FigureKind; caption: string }; // drawn illustration, shown on home + project page
	images?: { src: string; caption?: string }[]; // put files in static/projects/{id}/
}
