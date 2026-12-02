import { Icon } from './Icons.jsx';
import { generalMessage, whatsappLink } from '../utils/messages.js';

function CtaBanner() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta">
          <Icon name="car" />
          <div>
            <h2 id="cta-title">Ready to find your dream car?</h2>
            <p>Browse the inventory or message us today.</p>
          </div>
          <div className="button-row">
            <a className="button button-red" href="#inventory">
              Explore inventory
            </a>
            <a className="button button-ghost" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">
              <Icon name="phone" />
              Talk to sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
