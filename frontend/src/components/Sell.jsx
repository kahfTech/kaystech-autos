import RequestForm, { ZohoForm } from './RequestForm.jsx';
import { Icon } from './Icons.jsx';
import { business, zoho } from '../config.js';
import { toLines } from '../utils/messages.js';

const requests = [
  'Sell my car',
  'Trade in my car for another',
  'Put my car on consignment',
  'Find a car for me',
  'Ask a question',
];

const steps = [
  { title: 'Submit your car details', text: 'Fill in the form with your details and your car’s details.' },
  { title: 'Get an offer', text: 'We agree a time to inspect the car, then make you an offer.' },
  { title: 'Complete the sale', text: 'Agree, sign the papers and get paid.' },
];

const promises = [
  { icon: 'bolt', label: 'Fast process' },
  { icon: 'scale', label: 'Fair valuation' },
  { icon: 'shield', label: 'Reliable transactions' },
];

function buildMessage(values) {
  return `Hello ${business.name}, I have a request.\n${toLines([
    ['Request', values.request],
    ['Name', values.name],
    ['Phone', values.phone],
    ['email', values.email],
    ['Car', values.car],
    ['Details', values.details],
  ])}`;
}

function toPayload(values) {
  return {
    kind: values.request,
    name: values.name,
    phone: values.phone,
    email: values.email,
    car_text: values.car || '',
    details: values.details,
  };
}

function Sell() {
  return (
    <section className="section section-tint" id="sell" aria-labelledby="sell-title">
      <div className="wrap split">
        <div>
          <h2 id="sell-title">We buy your car</h2>
          <p className="lead">
            Looking to sell? We make it easy. We buy all kinds of vehicles, take trade-ins, and can sell
            your car for you on consignment.
          </p>

          <ol className="sell-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <ul className="promises">
            {promises.map((item) => (
              <li key={item.label}>
                <Icon name={item.icon} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          {zoho.enquiryFormUrl ? (
            <ZohoForm url={zoho.enquiryFormUrl} title="Sell your car" />
          ) : (
            <RequestForm
              subject="Website enquiry"
              sendLabel="Send on WhatsApp"
              buildMessage={buildMessage}
              endpoint="enquiries"
              toPayload={toPayload}
            >
              <label className="full">
                What do you want to do?
                <select name="request">
                  {requests.map((item) => (
                    <option key={item}>{item}</option>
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
              <label className="full">
                Car make, model and year (optional)
                <input name="car" />
              </label>
              <label className="full">
                Details
                <textarea name="details" rows="4" required />
              </label>
              <p className="full fine-print">After you send this, please share at least 8 clear photos of the car in the WhatsApp chat.</p>
            </RequestForm>
          )}
        </div>
      </div>
    </section>
  );
}

export default Sell;
