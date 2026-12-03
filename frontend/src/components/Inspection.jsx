import RequestForm, { ZohoForm } from './RequestForm.jsx';
import { business, zoho } from '../config.js';
import { describeCar, toLines } from '../utils/messages.js';
import { carTitle, formatPrice } from '../utils/format.js';

// Today's date on the visitor's device, written as YYYY-MM-DD.
function today() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

function Inspection({ cars, selectedId, onSelect }) {
  function buildMessage(values) {
    const car = cars.find((item) => item.id === values.car);
    return `Hello ${business.name}, I want to book a car inspection.\n${toLines([
      ['Car', car ? describeCar(car) : 'Not decided yet'],
      ['Name', values.name],
      ['Phone', values.phone],
      ['email', values.email],
      ['Date', values.date],
      ['Time', values.time],
      ['Location', values.location],
      ['Note', values.note],
    ])}`;
  }

  function toPayload(values) {
    return {
      car: values.car || null,
      name: values.name,
      phone: values.phone,
      email: values.email,
      date: values.date,
      time: values.time,
      location: values.location,
      note: values.note || '',
    };
  }

  return (
    <section className="section" id="inspection" aria-labelledby="inspection-title">
      <div className="wrap split">
        <div>
          <h2 id="inspection-title">Book an inspection</h2>
          <p>See the car, start the engine and take your time. We will confirm your visit on WhatsApp.</p>
          <p>Please wait for our confirmation before you set out.</p>
        </div>

        <div className="panel">
          {zoho.inspectionFormUrl ? (
            <ZohoForm url={zoho.inspectionFormUrl} title="Book an inspection" />
          ) : (
            <RequestForm
              subject="Car inspection booking"
              sendLabel="Book on WhatsApp"
              buildMessage={buildMessage}
              endpoint="inspections"
              toPayload={toPayload}
            >
              <label className="full">
                Car
                <select name="car" value={selectedId} onChange={(e) => onSelect(e.target.value)}>
                  <option value="">I have not decided yet</option>
                  {cars
                    .filter((car) => !car.sold)
                    .map((car) => (
                      <option key={car.id} value={car.id}>
                        {carTitle(car)}, {formatPrice(car.price)}
                        {car.sample ? ' (sample)' : ''}
                      </option>
                    ))}
                </select>
              </label>
              <label>
                Your name
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              <label className="full">
                Email address
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Date
                <input name="date" type="date" min={today()} required />
              </label>
              <label>
                Time
                <input name="time" type="time" required />
              </label>
              <label className="full">
                Location
                <select name="location">
                  {business.locations.map((place) => (
                    <option key={place.id}>{place.name}</option>
                  ))}
                </select>
              </label>
              <label className="full">
                Note (optional)
                <textarea name="note" rows="3" />
              </label>
            </RequestForm>
          )}
        </div>
      </div>
    </section>
  );
}

export default Inspection;
