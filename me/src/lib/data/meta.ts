import type { Area } from '$lib/types';

export const areaInfo: Record<Area, { label: string; color: string }> = {
	research: { label: 'Research', color: 'var(--research)' },
	software: { label: 'Software', color: 'var(--software)' },
	hardware: { label: 'Hardware', color: 'var(--hardware)' }
};

export const contact = {
	email: 'bishoypramanik@gmail.com',
	github: 'https://github.com/bishyboi',
	linkedin: 'https://linkedin.com/in/bishoypramanik',
	location: 'Rochester, MN'
};
