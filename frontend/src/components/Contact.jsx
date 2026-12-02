import { business } from '../config.js';
import { generalMessage, whatsappLink } from '../utils/messages.js';
import { Icon, WhatsAppIcon } from './Icons.jsx';

function mapLink(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function Contact() {
  return (
    <section className="section section-tint" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Visit or call us</h2>

        <div className="locations">
          {business.locations.map((place) => (
            <div key={place.id} className="location">
              <Icon name="pin" />
              <h3>{place.name}</h3>
              <address>{place.address}</address>
              <a href={mapLink(place.address)} target="_blank" rel="noreferrer">
                Open in Google Maps
              </a>
            </div>
          ))}
        </div>

        <div className="reach">
          <ul>
            {business.phones.map((phone) => (
              <li key={phone.tel}>
                <a href={`tel:${phone.tel}`}>{phone.label}</a>
              </li>
            ))}
          </ul>
          <a className="email" href={`mailto:${business.email}`}>
            {business.email}
          </a>
          <a className="button button-whatsapp" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
