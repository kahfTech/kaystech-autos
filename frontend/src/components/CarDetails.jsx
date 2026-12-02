import { useEffect, useRef, useState } from 'react';
import { CarImage } from './CarCard.jsx';
import { Icon, WhatsAppIcon } from './Icons.jsx';
import { paystack } from '../config.js';
import { carTitle, formatMileage, formatPrice, photoUrl } from '../utils/format.js';
import { carQuestionMessage, paymentMessage, whatsappLink } from '../utils/messages.js';

function CarDetails({ car, isSaved, onSave, onClose, onBook }) {
  const dialogRef = useRef(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('no-scroll');
    return () => document.body.classList.remove('no-scroll');
  }, []);

  const rows = [
    ['Condition', car.condition],
    ['Year', car.year],
    ['Mileage', formatMileage(car.mileage)],
    ['Gearbox', car.transmission],
    ['Fuel', car.fuel],
    ['Body type', car.body],
    ['Colour', car.colour],
    ['Location', car.location],
  ];

  return (
    <dialog
      ref={dialogRef}
      className="details"
      aria-labelledby="details-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialogRef.current && onClose()}
    >
      <div className="details-body">
        <button type="button" className="details-close" onClick={onClose}>
          Close
        </button>

        <div className="details-photo">
          <CarImage car={car} photo={car.photos[photoIndex]} />
        </div>

        {car.photos.length > 1 && (
          <div className="thumbs">
            {car.photos.map((photo, index) => (
              <button
                key={photo}
                type="button"
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={index === photoIndex}
                onClick={() => setPhotoIndex(index)}
              >
                <img src={photoUrl(photo)} alt="" />
              </button>
            ))}
          </div>
        )}

        <div className="details-content">
          <h2 id="details-title">{carTitle(car)}</h2>
          <p className="price">{formatPrice(car.price)}</p>
          {car.sample && <p className="notice">This is a sample listing, not a car for sale.</p>}
          <p>{car.notes}</p>

          <dl className="spec-table">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          {car.sold ? (
            <p className="notice">This car has been sold. Message us to find a similar one.</p>
          ) : (
            <>
              <h3 className="paths-title">Three ways to move forward</h3>
              <div className="paths">
                <a className="button button-whatsapp" href={whatsappLink(paymentMessage(car))} target="_blank" rel="noreferrer">
                  <WhatsAppIcon />
                  Buy on WhatsApp
                </a>
                <button type="button" className="button button-outline" disabled={!paystack.enabled}>
                  {paystack.enabled ? 'Pay online' : 'Pay online (coming soon)'}
                </button>
                <button type="button" className="button button-navy" onClick={() => onBook(car.id)}>
                  <Icon name="calendar" />
                  Book inspection
                </button>
              </div>
              <p className="fine-print">
                On WhatsApp we confirm the car is available, then send the account details. We suggest you
                inspect the car before you pay.
              </p>
            </>
          )}

          <div className="details-links">
            <a href={whatsappLink(carQuestionMessage(car))} target="_blank" rel="noreferrer">
              Ask a question about this car
            </a>
            <button type="button" aria-pressed={isSaved} onClick={() => onSave(car.id)}>
              {isSaved ? 'Saved. Remove from saved' : 'Save this car'}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default CarDetails;
