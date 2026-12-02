import { useState } from 'react';
import { saveRecord } from '../api/client.js';
import { emailLink, whatsappLink } from '../utils/messages.js';
import { WhatsAppIcon } from './Icons.jsx';

// Shared shell for the inspection and sell forms.
//   buildMessage  turns the form values into the WhatsApp or email text
//   endpoint      the backend path that stores the request (for example "inspections")
//   toPayload     turns the form values into what that backend path expects
function RequestForm({ subject, sendLabel, buildMessage, endpoint, toPayload, children }) {
  const [status, setStatus] = useState('');

  function readValues(form) {
    return Object.fromEntries(new FormData(form));
  }

  function sendToWhatsApp(event) {
    event.preventDefault();
    const values = readValues(event.currentTarget);
    // Open WhatsApp first so the phone does not block it, then save a copy for the team.
    window.open(whatsappLink(buildMessage(values)), '_blank', 'noopener');
    saveRecord(endpoint, toPayload(values));
    setStatus('Your message is ready in WhatsApp. Press send there to finish.');
  }

  function sendByEmail(event) {
    const form = event.currentTarget.form;
    if (!form.reportValidity()) return;
    const values = readValues(form);
    saveRecord(endpoint, toPayload(values));
    window.location.href = emailLink(subject, buildMessage(values));
    setStatus('Your email app should open with the message. Press send there to finish.');
  }

  return (
    <form className="form" onSubmit={sendToWhatsApp}>
      {children}
      <div className="form-actions">
        <button type="submit" className="button button-whatsapp">
          <WhatsAppIcon />
          {sendLabel}
        </button>
        <button type="button" className="button button-outline" onClick={sendByEmail}>
          Send by email
        </button>
      </div>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  );
}

function ZohoForm({ url, title }) {
  return <iframe className="zoho-frame" src={url} title={title} loading="lazy" />;
}

export { ZohoForm };
export default RequestForm;
