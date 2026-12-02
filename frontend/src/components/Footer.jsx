import { Fragment } from 'react';
import logo from '../assets/logo-white.svg';
import developerLogo from '../assets/kahftech-logo.jpg';
import { business, developer } from '../config.js';
import { generalMessage, hireDeveloperLink, whatsappLink } from '../utils/messages.js';
import { WhatsAppIcon } from './Icons.jsx';

const columns = [
  {
    title: 'Quick links',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'All cars', href: '#inventory' },
      { label: 'Featured cars', href: '#featured' },
      { label: 'New arrivals', href: '#new-arrivals' },
      { label: 'Contact us', href: '#contact' },
    ],
  },
  {
    title: 'Customer support',
    links: [
      { label: 'FAQs', href: '#faq' },
      { label: 'Talk to sales', href: whatsappLink(generalMessage), external: true },
      { label: 'WhatsApp us', href: whatsappLink(generalMessage), external: true },
    ],
  },
  {
    title: 'Our services',
    links: [
      { label: 'Buy a car', href: '#inventory' },
      { label: 'Sell your car', href: '#sell' },
      { label: 'Vehicle inspection', href: '#inspection' },
    ],
  },
];

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <img src={logo} alt={business.name} width="200" height="59" />
            <p>Your trusted destination for quality vehicles in Lagos. Buy and sell with confidence.</p>
            <p className="legal">RC {business.rcNumber}</p>
            <p className="legal">
              {business.phones.map((phone, index) => (
                <Fragment key={phone.tel}>
                  {index > 0 && ' · '}
                  <span className="nowrap">{phone.label}</span>
                </Fragment>
              ))}
              <br />
              {business.email}
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="wrap footer-legal">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
        </div>
      </div>

      <div className="credit">
        <div className="wrap credit-row">
          <img src={developerLogo} alt={`${developer.name}: innovate, secure, transform`} width="252" height="80" />
          <p>
            <strong>Designed and built by {developer.name}.</strong> We design, we build, we secure. Need a
            website for your business?
          </p>
          <a className="button button-cyan" href={hireDeveloperLink} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            Hire {developer.name}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
