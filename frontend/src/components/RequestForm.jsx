import { useState } from 'react';
import { saveRecord } from '../api/client.js';
import { whatsappLink } from '../utils/messages.js';
import { WhatsAppIcon } from './Icons.jsx';

// Shared shell for the inspection and sell forms.
//   buildMessage  turns the form values into the WhatsApp text
//   endpoint      the backend path that stores the request (for example "inspections")
//   toPayload     turns the form values into what that backend path expects
//   submitLabel   text on the main button
function RequestForm({ submitLabel = 'Submit request', buildMessage, endpoint, toPayload, children }) {
  const [state, setState] = useState('idle'); // idle | sending | sent | error

  function readValues(form) {
    return Object.fromEntries(new FormData(form));
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readValues(form);
    setState('sending');
    const saved = await saveRecord(endpoint, toPayload(values));
    if (saved) {
      form.reset();
      setState('sent');
    } else {
      setState('error');
    }
  }

  function chatOnWhatsApp(event) {
    const form = event.currentTarget.form;
    if (!form.reportValidity()) return;
    const values = readValues(form);
    window.open(whatsappLink(buildMessage(values)), '_blank', 'noopener');
    saveRecord(endpoint, toPayload(values));
    setState('whatsapp');
  }

  const sending = state === 'sending';

  return (
    <form className="form" onSubmit={submit}>
      {children}
      <div className="form-actions">
        <button type="submit" className="button button-primary" disabled={sending}>
          {sending ? 'Sending...' : submitLabel}
        </button>
        <button type="button" className="button button-whatsapp" onClick={chatOnWhatsApp} disabled={sending}>
          <WhatsAppIcon />
          Or chat on WhatsApp
        </button>
      </div>
      <p className={`form-status${state === 'error' ? ' form-status-error' : ''}`} role="status">
        {state === 'sent' && 'Thank you. We have received your request and will contact you shortly.'}
        {state === 'whatsapp' && 'Your message is ready in WhatsApp. Press send there to finish.'}
        {state === 'error' &&
          'We could not send your request. Please try again, or chat with us on WhatsApp.'}
      </p>
    </form>
  );
}

function ZohoForm({ url, title }) {
  return <iframe className="zoho-frame" src={url} title={title} loading="lazy" />;
}

export { ZohoForm };
export default RequestForm;