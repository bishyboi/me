export interface Publication {
	title: string;
	url: string;
	venue: string;
	year: string;
	status: 'Published' | 'Preprint';
	authors: string[];
	me: string; // how my name appears, highlighted in the author list
	projectId?: string; // related project window
}

export const publications: Publication[] = [
	{
		title:
			'Increased symptomatic autonomic dysfunction is associated with greater cardiovascular endothelial dysfunction following spinal cord injury',
		url: 'https://onlinelibrary.wiley.com/doi/10.1002/pmrj.70069',
		venue: 'PM&R',
		year: '2025',
		status: 'Published',
		authors: ['Pramanik B', 'Fernandez KA', 'Seidel-Miller K', 'Park A', 'Solinsky R'],
		me: 'Pramanik B',
		projectId: 'bwave_fmd_tool'
	},
	{
		title:
			'A translational open-source flow mediated dilation assessment tool with improved automated edge detection',
		url: 'https://www.medrxiv.org/content/10.1101/2025.03.18.25324231v1',
		venue: 'medRxiv',
		year: '2025',
		status: 'Preprint',
		authors: ['Pramanik B', 'Veith D', 'Fernandez KA', 'Asp AJ', 'Solinsky R'],
		me: 'Pramanik B',
		projectId: 'bwave_fmd_tool'
	}
];

export const researchAreas = [
	'Spinal cord injury',
	'Autonomic dysfunction',
	'Flow-mediated dilation',
	'Biomedical signal processing',
	'Computer vision',
	'Unsupervised learning'
];
