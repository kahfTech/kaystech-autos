import { Icon } from './Icons.jsx';

const reasons = [
  {
    icon: 'shield',
    title: 'Trusted and verified vehicles',
    text: 'See each car in person before you pay. Bring your own mechanic if you want a second opinion.',
  },
  {
    icon: 'tag',
    title: 'Competitive pricing',
    text: 'The price is on every car, so you know where you stand before you call.',
  },
  {
    icon: 'headset',
    title: 'Reliable customer support',
    text: 'Reach us on WhatsApp or by phone. Ask for more details about any car.',
  },
  {
    icon: 'check',
    title: 'Seamless buying experience',
    text: 'Choose a car, inspect it, pay and collect. We guide you through each step.',
  },
];

function WhyChoose() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="wrap">
        <h2 id="why-title">Why choose Kaystech Autos?</h2>
        <p className="lead">We want your car purchase in Lagos to be clear and stress-free from the first message.</p>

        <ul className="reasons">
          {reasons.map((reason) => (
            <li key={reason.title}>
              <span className="reason-icon">
                <Icon name={reason.icon} />
              </span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WhyChoose;
