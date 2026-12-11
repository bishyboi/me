import type { IconName } from '$lib/components/Icon.svelte';

// `core: true` marks the tools used most, shown first and emphasized.
export const skillGroups: { label: string; icon: IconName; items: { name: string; core?: boolean }[] }[] = [
	{
		label: 'Languages',
		icon: 'code',
		items: [
			{ name: 'Python', core: true },
			{ name: 'TypeScript', core: true },
			{ name: 'SQL', core: true },
			{ name: 'R' },
			{ name: 'MATLAB' },
			{ name: 'JavaScript' },
			{ name: 'C++' },
			{ name: 'Bash' }
		]
	},
	{
		label: 'Data science and ML',
		icon: 'scatter',
		items: [
			{ name: 'pandas', core: true },
			{ name: 'NumPy', core: true },
			{ name: 'SciPy', core: true },
			{ name: 'scikit-learn', core: true },
			{ name: 'UMAP' },
			{ name: 'HDBSCAN' },
			{ name: 'TensorFlow / Keras' },
			{ name: 'DTW' },
			{ name: 'Topological data analysis' },
			{ name: 'DESeq2' },
			{ name: 'GroundingDINO' },
			{ name: 'LLaVA' }
		]
	},
	{
		label: 'Signals and vision',
		icon: 'pulse',
		items: [
			{ name: 'Physiological signal processing', core: true },
			{ name: 'OpenCV', core: true },
			{ name: 'MediaPipe' },
			{ name: 'EEGLAB' },
			{ name: 'Spectral analysis' }
		]
	},
	{
		label: 'Apps and tooling',
		icon: 'layers',
		items: [
			{ name: 'Streamlit', core: true },
			{ name: 'SvelteKit', core: true },
			{ name: 'FastAPI' },
			{ name: 'NiceGUI' },
			{ name: 'Parquet' },
			{ name: 'PyInstaller' },
			{ name: 'pytest' },
			{ name: 'GitHub Actions' },
			{ name: 'Tailwind CSS' }
		]
	},
	{
		label: 'Hardware',
		icon: 'zap',
		items: [
			{ name: 'Arduino' },
			{ name: 'Raspberry Pi' },
			{ name: 'CAD / 3D printing' },
			{ name: 'EMG and EEG sensors' }
		]
	}
];

export const spokenLanguages = [
	{ name: 'English', level: 'Native' },
	{ name: 'French', level: 'B2' },
	{ name: 'Spanish', level: 'B1' },
	{ name: 'Arabic', level: 'A2' }
];
