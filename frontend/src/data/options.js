const conditions = [
  { value: 'Tokunbo', label: 'Tokunbo (UK used)' },
  { value: 'Nigerian used', label: 'Nigerian used' },
  { value: 'Brand new', label: 'Brand new' },
];

const bodyTypes = ['Sedan', 'SUV', 'Pickup', 'Minivan', 'Hatchback'];

const priceLimits = [
  { value: '10000000', label: 'Up to ₦10 million' },
  { value: '15000000', label: 'Up to ₦15 million' },
  { value: '30000000', label: 'Up to ₦30 million' },
  { value: '60000000', label: 'Up to ₦60 million' },
  { value: '150000000', label: 'Up to ₦150 million' },
];

const emptyFilters = {
  make: '',
  model: '',
  year: '',
  maxPrice: '',
  condition: '',
  body: '',
  search: '',
  sort: 'newest',
  savedOnly: false,
};

export { conditions, bodyTypes, priceLimits, emptyFilters };
