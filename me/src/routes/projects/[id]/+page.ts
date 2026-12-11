import { error } from '@sveltejs/kit';
import { projects } from '$lib/data/projects';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => projects.map((p) => ({ id: p.id }));

export const load: PageLoad = ({ params }) => {
	const i = projects.findIndex((p) => p.id === params.id);
	if (i < 0) error(404, 'Project not found');
	return {
		project: projects[i],
		prev: projects[(i - 1 + projects.length) % projects.length],
		next: projects[(i + 1) % projects.length],
		figNo: projects.filter((p) => p.figure).findIndex((p) => p.id === params.id) + 1
	};
};
