import { Icon } from './Icons.jsx';
import { priceLimits } from '../data/options.js';
import { business } from '../config.js';

const trustPoints = [
  { icon: 'shield', title: 'Trusted dealership', text: `Registered company, RC ${business.rcNumber}` },
  { icon: 'car', title: 'Wide range of cars', text: 'Tokunbo, Nigerian used and new' },
  { icon: 'tag', title: 'Clear prices', text: 'Every price is shown online' },
  { icon: 'pin', title: 'Two locations', text: 'Both off AIT Road, Alagbado' },
];

function Hero({ cars, filters, onChange, onSearch }) {
  const makes = [...new Set(cars.map((car) => car.make))].sort();
  const models = [
    ...new Set(cars.filter((car) => !filters.make || car.make === filters.make).map((car) => car.model)),
  ].sort();
  const years = [...new Set(cars.map((car) => car.year))].sort((a, b) => b - a);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <section className="hero" id="top">
      <img
        className="hero-photo"
        src={`${import.meta.env.BASE_URL}cars/storefront.jpg`}
        alt="The Kaystech Autos showroom in Alagbado with cars parked in front"
        width="1377"
        height="695"
      />

      <div className="wrap hero-content">
        <h1>
          Find your perfect UK used car in <span className="hero-place">Lagos</span>
        </h1>
        <p>
          Browse Tokunbo and Nigerian used cars with the price on every one. Book an inspection, then buy
          with confidence. We also buy cars and take trade-ins.
        </p>

        <form className="finder" onSubmit={handleSubmit} aria-label="Find a car">
          <label>
            <Icon name="car" />
            <span>
              Make
              <select value={filters.make} onChange={(e) => onChange({ make: e.target.value, model: '' })}>
                <option value="">Any make</option>
                {makes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </span>
          </label>
          <label>
            <Icon name="car" />
            <span>
              Model
              <select value={filters.model} onChange={(e) => onChange({ model: e.target.value })}>
                <option value="">Any model</option>
                {models.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </span>
          </label>
          <label>
            <Icon name="calendar" />
            <span>
              Year from
              <select value={filters.year} onChange={(e) => onChange({ year: e.target.value })}>
                <option value="">Any year</option>
                {years.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </span>
          </label>
          <label>
            <Icon name="tag" />
            <span>
              Max price
              <select value={filters.maxPrice} onChange={(e) => onChange({ maxPrice: e.target.value })}>
                <option value="">Any price</option>
                {priceLimits.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <button type="submit" className="button button-teal finder-button">
            <Icon name="search" />
            Search cars
          </button>
        </form>

        <div className="hero-buttons">
          <a className="button button-teal" href="#inventory">
            Explore cars
          </a>
          <a className="button button-ghost" href="#sell">
            Sell your car
          </a>
        </div>
      </div>

      <div className="trust">
        <ul className="wrap trust-row">
          {trustPoints.map((point) => (
            <li key={point.title}>
              <Icon name={point.icon} />
              <span>
                <strong>{point.title}</strong>
                {point.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
