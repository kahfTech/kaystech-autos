import CarCard from './CarCard.jsx';
import { business } from '../config.js';
import { generalMessage, whatsappLink } from '../utils/messages.js';

// Shown instead of cars while the backend loads, or if it cannot be reached.
function CarsNotice({ status }) {
  if (status === 'loading') {
    return <p className="notice-box">Loading cars…</p>;
  }

  return (
    <div className="notice-box">
      <p>We could not load the cars just now. Please refresh the page, or chat with us and we will send you the list.</p>
      <a className="button button-whatsapp" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">
        Chat on WhatsApp
      </a>
    </div>
  );
}

// Used for "Featured cars" and "New arrivals".
function CarSection({ id, title, intro, cars, status, savedIds, onSave, onView, linkHref, linkLabel, tinted }) {
  return (
    <section className={tinted ? 'section section-tint' : 'section'} id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 id={`${id}-title`}>{title}</h2>
            {intro && <p>{intro}</p>}
          </div>
          <a className="text-link" href={linkHref}>
            {linkLabel}
          </a>
        </div>

        {status !== 'ready' ? (
          <CarsNotice status={status} />
        ) : cars.length === 0 ? (
          <p className="notice-box">
            No cars in this list yet. Check the full inventory below, or message {business.name} on WhatsApp.
          </p>
        ) : (
          <div className="car-grid">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} isSaved={savedIds.includes(car.id)} onSave={onSave} onView={onView} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export { CarsNotice };
export default CarSection;
