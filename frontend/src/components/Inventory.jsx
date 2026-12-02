import CarCard from './CarCard.jsx';
import { CarsNotice } from './CarSection.jsx';
import { bodyTypes, conditions, emptyFilters, priceLimits } from '../data/options.js';
import { business } from '../config.js';
import { filterCars, hasActiveFilters } from '../utils/filterCars.js';
import { whatsappLink } from '../utils/messages.js';

function Inventory({ cars, status, filters, savedIds, onChange, onSave, onView }) {
  const results = filterCars(cars, filters, savedIds);
  const makes = [...new Set(cars.map((car) => car.make))].sort();
  const hasSamples = cars.some((car) => car.sample);
  const askMessage = `Hello ${business.name}, I am looking for a car that is not on your website. ${[
    filters.condition,
    filters.make,
    filters.model,
    filters.body,
    filters.search,
    filters.year && `from ${filters.year}`,
    filters.maxPrice && `budget up to ₦${Number(filters.maxPrice).toLocaleString('en-NG')}`,
  ]
    .filter(Boolean)
    .join(', ')}`;

  return (
    <section className="section section-tint" id="inventory" aria-labelledby="inventory-title">
      <div className="wrap">
        <h2 id="inventory-title">All cars</h2>
        {hasSamples && (
          <p className="notice">
            Cars marked “Sample” are examples only. Their prices and details are not real offers.
          </p>
        )}

        <div className="tabs" role="group" aria-label="Condition">
          <button type="button" aria-pressed={!filters.condition && !filters.savedOnly} onClick={() => onChange({ condition: '', savedOnly: false })}>
            All cars
          </button>
          {conditions.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filters.condition === item.value}
              onClick={() => onChange({ condition: item.value, savedOnly: false })}
            >
              {item.label}
            </button>
          ))}
          <button type="button" aria-pressed={filters.savedOnly} onClick={() => onChange({ savedOnly: !filters.savedOnly, condition: '' })}>
            Saved ({savedIds.length})
          </button>
        </div>

        <div className="filters">
          <label>
            Search
            <input
              type="search"
              placeholder="Try Camry or Lexus"
              value={filters.search}
              onChange={(e) => onChange({ search: e.target.value })}
            />
          </label>
          <label>
            Make
            <select value={filters.make} onChange={(e) => onChange({ make: e.target.value, model: '' })}>
              <option value="">Any make</option>
              {makes.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Body type
            <select value={filters.body} onChange={(e) => onChange({ body: e.target.value })}>
              <option value="">Any body type</option>
              {bodyTypes.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Budget
            <select value={filters.maxPrice} onChange={(e) => onChange({ maxPrice: e.target.value })}>
              <option value="">Any price</option>
              {priceLimits.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort by
            <select value={filters.sort} onChange={(e) => onChange({ sort: e.target.value })}>
              <option value="newest">Newest year</option>
              <option value="cheapest">Lowest price</option>
              <option value="expensive">Highest price</option>
            </select>
          </label>
        </div>

        {(filters.model || filters.year) && (
          <p className="chips">
            {filters.model && (
              <button type="button" onClick={() => onChange({ model: '' })}>
                Model: {filters.model} ✕
              </button>
            )}
            {filters.year && (
              <button type="button" onClick={() => onChange({ year: '' })}>
                From {filters.year} ✕
              </button>
            )}
          </p>
        )}

        {status !== 'ready' ? (
          <CarsNotice status={status} />
        ) : (
          <>
            <p className="count" aria-live="polite">
              {results.length === 1 ? '1 car found' : `${results.length} cars found`}
            </p>

            {results.length > 0 ? (
              <div className="car-grid">
                {results.map((car) => (
                  <CarCard key={car.id} car={car} isSaved={savedIds.includes(car.id)} onSave={onSave} onView={onView} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <h3>{filters.savedOnly ? 'You have not saved any cars yet' : 'No car matches these filters'}</h3>
                <p>
                  {filters.savedOnly
                    ? 'Tap the heart on a car to save it here.'
                    : 'Clear the filters, or tell us what you want and we will look for it.'}
                </p>
                <div className="button-row">
                  {hasActiveFilters(filters) && (
                    <button type="button" className="button button-outline" onClick={() => onChange(emptyFilters)}>
                      Clear filters
                    </button>
                  )}
                  <a className="button button-whatsapp" href={whatsappLink(askMessage)} target="_blank" rel="noreferrer">
                    Ask us on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Inventory;
