// The only file to edit in the morning: put in each street's top recorded CLOSED sale from REcolorado.
// price in dollars (e.g. 21500000), year it closed (e.g. 2024). Leave null to show "PRICE PENDING".
export type Stop = {key: string; name: string; area: string; ft: number; price: number | null; year: number | null};
export const STOPS: Stop[] = [
  {key: 'forest', name: 'Forest Road', area: 'Vail Village', ft: 8200, price: null, year: null},
  {key: 'beaverdam', name: 'Beaver Dam Road', area: 'Vail Village', ft: 8150, price: null, year: null},
  {key: 'rockledge', name: 'Rockledge Road', area: 'Vail Village', ft: 8350, price: null, year: null},
  {key: 'millcreek', name: 'Mill Creek Circle', area: 'Vail Village', ft: 8200, price: null, year: null},
  {key: 'spraddle', name: 'Spraddle Creek', area: 'North of Vail Village', ft: 8550, price: null, year: null},
  {key: 'booth', name: 'Booth Creek', area: 'East Vail', ft: 8350, price: null, year: null},
];
