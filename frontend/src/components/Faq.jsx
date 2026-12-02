import { useEffect, useState } from 'react';
import builtInFaqs from '../data/faqs.json';
import { apiEnabled, fetchFaqs } from '../api/client.js';
import { Icon } from './Icons.jsx';

function Faq() {
  const [faqs, setFaqs] = useState(builtInFaqs);

  // With a backend, the team edits these answers in the admin. If it cannot be
  // reached, the built-in answers stay on the page.
  useEffect(() => {
    if (!apiEnabled) return undefined;
    const controller = new AbortController();
    fetchFaqs(controller.signal)
      .then((items) => items.length && setFaqs(items))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap split faq">
        <div>
          <h2 id="faq-title">Frequently asked questions</h2>
          <p>Quick answers about buying and selling with Kaystech Autos.</p>
        </div>

        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <Icon name="chevron" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
