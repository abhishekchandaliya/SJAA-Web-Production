// Places where SJAA works. lat/lon are the true positions; they place the points on the map.
// scope: 'raj' Rajasthan, 'india' elsewhere in India, 'world' abroad.
export interface Place { name: string; lat: number; lon: number; scope: 'raj' | 'india' | 'world'; full?: string; label?: 'l' | 'r' | 't' | 'b'; }

export const home = { name: 'Jaipur', lat: 26.91, lon: 75.79 };

export const places: Place[] = [
  { name: 'Ajmer', lat: 26.45, lon: 74.64, scope: 'raj', label: 'l' },
  { name: 'Alwar', lat: 27.56, lon: 76.62, scope: 'raj' },
  { name: 'Pali', lat: 25.77, lon: 73.32, scope: 'raj', label: 'l' },
  { name: 'Sikar', lat: 27.61, lon: 75.14, scope: 'raj', label: 'l' },
  { name: 'Jalore', lat: 25.35, lon: 72.62, scope: 'raj', label: 'l' },
  { name: 'Bhilwara', lat: 25.35, lon: 74.64, scope: 'raj', label: 't' },
  { name: 'Jodhpur', lat: 26.24, lon: 73.02, scope: 'raj', label: 'l' },
  { name: 'Bikaner', lat: 28.02, lon: 73.31, scope: 'raj', label: 'l' },
  { name: 'Kota', lat: 25.18, lon: 75.84, scope: 'raj' },
  { name: 'Udaipur', lat: 24.58, lon: 73.71, scope: 'raj', label: 'r' },
  { name: 'Abu Road', lat: 24.48, lon: 72.78, scope: 'raj', label: 'l' },
  { name: 'Delhi NCR', lat: 28.61, lon: 77.21, scope: 'india' },
  { name: 'Maharashtra', lat: 19.08, lon: 72.88, scope: 'india', label: 'l' },
  { name: 'Bhopal', lat: 23.26, lon: 77.41, scope: 'india' },
  { name: 'Hyderabad', lat: 17.39, lon: 78.49, scope: 'india', label: 'l' },
  { name: 'Visakhapatnam', lat: 17.69, lon: 83.22, scope: 'india' },
  { name: 'Nepal', full: 'Kathmandu, Nepal', lat: 27.72, lon: 85.32, scope: 'world' },
  { name: 'Zambia', full: 'Zambia, Africa', lat: -15.42, lon: 28.28, scope: 'world', label: 'l' },
  { name: 'London, U.K.', lat: 51.51, lon: -0.13, scope: 'world', label: 't' },
];

export const groups = [
  { key: 'raj', title: 'Rajasthan', text: 'Our home ground. Completed and ongoing work across the state.' },
  { key: 'india', title: 'Across India', text: 'Projects in the pipeline with a pan-India approach.' },
  { key: 'world', title: 'International', text: 'Ongoing landscape projects outside India.' },
] as const;
