// Places where SJAA works. lat/lon are the true positions; they place the points on the map.
// scope: 'raj' Rajasthan, 'india' elsewhere in India, 'world' abroad. stage appears under the name.
export interface Place { name: string; lat: number; lon: number; scope: 'raj' | 'india' | 'world'; stage?: string; full?: string; label?: 'l' | 'r' | 't' | 'b'; }

export const home = { name: 'Jaipur', lat: 26.91, lon: 75.79 };

export const places: Place[] = [
  { name: 'Ajmer', lat: 26.45, lon: 74.64, scope: 'raj', label: 'l' },
  { name: 'Alwar', lat: 27.56, lon: 76.62, scope: 'raj' },
  { name: 'Pali', lat: 25.77, lon: 73.32, scope: 'raj', label: 'l' },
  { name: 'Sikar', lat: 27.61, lon: 75.14, scope: 'raj', label: 'l' },
  { name: 'Jalore', lat: 25.35, lon: 72.62, scope: 'raj', label: 'l' },
  { name: 'Bhilwara', lat: 25.35, lon: 74.64, scope: 'raj', label: 'r' },
  { name: 'Jodhpur', lat: 26.24, lon: 73.02, scope: 'raj', label: 'l' },
  { name: 'Bikaner', lat: 28.02, lon: 73.31, scope: 'raj', label: 'l' },
  { name: 'Delhi NCR', lat: 28.61, lon: 77.21, scope: 'india' },
  { name: 'Gujarat', lat: 23.02, lon: 72.57, scope: 'india', label: 'l' },
  { name: 'Maharashtra', lat: 19.08, lon: 72.88, scope: 'india', label: 'l' },
  { name: 'Hyderabad', lat: 17.39, lon: 78.49, scope: 'india' },
  { name: 'Bangalore', lat: 12.97, lon: 77.59, scope: 'india' },
  { name: 'Nepal', full: 'Kathmandu, Nepal', lat: 27.72, lon: 85.32, scope: 'world', stage: 'Ongoing' },
  { name: 'Zambia', full: 'Zambia, Africa', lat: -15.42, lon: 28.28, scope: 'world', stage: 'Ongoing', label: 'l' },
  { name: 'London, U.K.', lat: 51.51, lon: -0.13, scope: 'world', stage: 'Ongoing', label: 't' },
];

export const groups = [
  { key: 'raj', title: 'Rajasthan', text: 'Our home ground. Completed and ongoing work across the state.' },
  { key: 'india', title: 'Across India', text: 'Projects in the pipeline with a pan-India approach.' },
  { key: 'world', title: 'International', text: 'Ongoing landscape projects outside India.' },
] as const;
