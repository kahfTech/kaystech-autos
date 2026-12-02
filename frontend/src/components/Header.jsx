import { useState } from 'react';
import logo from '../assets/logo-white.svg';
import { generalMessage, whatsappLink } from '../utils/messages.js';
import { Icon } from './Icons.jsx';

const links = [
  { href: '#top', label: 'Home' },
  { href: '#inventory', label: 'Inventory' },
  { href: '#inspection', label: 'Book inspection' },
  { href: '#sell', label: 'Sell your car' },
  { href: '#contact', label: 'Contact' },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-logo" href="#top" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Kaystech Autos, home" width="150" height="44" />
        </a>

        <nav id="menu" className={isOpen ? 'nav is-open' : 'nav'} aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-buttons">
          <a className="button button-ghost" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">
            <Icon name="phone" />
            Talk to sales
          </a>
          <a className="button button-teal" href="#inventory">
            <Icon name="car" />
            Explore cars
          </a>
        </div>

        <button
          type="button"
          className="menu-button"
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}

export default Header;
