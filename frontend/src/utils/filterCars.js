function filterCars(cars, filters, savedIds) {
  const words = filters.search.trim().toLowerCase();

  const found = cars.filter(
    (car) =>
      (!filters.condition || car.condition === filters.condition) &&
      (!filters.body || car.body === filters.body) &&
      (!filters.make || car.make === filters.make) &&
      (!filters.model || car.model === filters.model) &&
      (!filters.year || car.year >= Number(filters.year)) &&
      (!filters.maxPrice || car.price <= Number(filters.maxPrice)) &&
      (!filters.savedOnly || savedIds.includes(car.id)) &&
      (!words || `${car.year} ${car.make} ${car.model} ${car.trim} ${car.colour}`.toLowerCase().includes(words)),
  );

  const sorters = {
    newest: (a, b) => b.year - a.year,
    cheapest: (a, b) => a.price - b.price,
    expensive: (a, b) => b.price - a.price,
  };

  // Sold cars always go to the end.
  return found.sort((a, b) => Number(a.sold) - Number(b.sold) || sorters[filters.sort](a, b));
}

function hasActiveFilters(filters) {
  return ['make', 'model', 'year', 'maxPrice', 'condition', 'body', 'search'].some((key) => filters[key]) || filters.savedOnly;
}

export { filterCars, hasActiveFilters };
