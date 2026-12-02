import CarArt from './CarArt.jsx';
import { Icon } from './Icons.jsx';
import { carTitle, formatMileage, formatPrice, photoUrl } from '../utils/format.js';

const badgeClass = {
  Tokunbo: 'badge badge-tokunbo',
  'Nigerian used': 'badge badge-nigerian',
  'Brand new': 'badge badge-new',
};

function CarImage({ car, photo = car.photos[0] }) {
  if (photo) {
    return <img src={photoUrl(photo)} alt={`${carTitle(car)} in ${car.colour.toLowerCase()}`} loading="lazy" />;
  }

  return (
    <div className="car-placeholder">
      <CarArt body={car.body} paint={car.paint} />
      <span>Photo coming soon</span>
    </div>
  );
}

function CarCard({ car, isSaved, onSave, onView }) {
  return (
    <article className="car-card">
      <div className="car-media">
        <button type="button" className="car-open" onClick={() => onView(car.id)} tabIndex={-1} aria-hidden="true">
          <CarImage car={car} />
        </button>
        <span className={badgeClass[car.condition]}>
          {car.condition === 'Tokunbo' && <Icon name="check" />}
          {car.condition}
        </span>
        <button
          type="button"
          className="heart"
          aria-pressed={isSaved}
          aria-label={`Save ${carTitle(car)}`}
          onClick={() => onSave(car.id)}
        >
          <Icon name="heart" filled={isSaved} />
        </button>
        {car.sample && <span className="tag tag-sample">Sample</span>}
        {car.sold && <span className="tag tag-sold">Sold</span>}
      </div>

      <div className="car-info">
        <h3>{carTitle(car)}</h3>
        <p className="price">{formatPrice(car.price)}</p>
        <p className="car-meta">
          {formatMileage(car.mileage)} · {car.transmission} · {car.fuel}
        </p>
        <p className="car-place">
          <Icon name="pin" />
          {car.location}
        </p>
        <button type="button" className="button button-teal button-wide" onClick={() => onView(car.id)}>
          View details
        </button>
      </div>
    </article>
  );
}

export { CarImage };
export default CarCard;
