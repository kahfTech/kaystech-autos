// One small icon set. Use it like <Icon name="search" />.
const paths = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.500 16.500L21 21',
  heart: 'M12 20s-7.500-4.600-7.500-10.300A4.200 4.200 0 0 1 12 7.200a4.200 4.200 0 0 1 7.500 2.500C19.500 15.400 12 20 12 20z',
  shield: 'M12 3l7.500 3v5.500c0 4.800-3.200 8.200-7.500 9.500-4.300-1.300-7.500-4.700-7.500-9.500V6zM8.500 12l2.500 2.500 4.500-5',
  car: 'M4 16v-4l2-5h12l2 5v4zM4 16v2.500M20 16v2.500M6 12h12',
  tag: 'M3.500 12.500V4.500h8l9 9-8 8zM8 9h.01',
  pin: 'M12 21s-7-6-7-11.500a7 7 0 0 1 14 0C19 15 12 21 12 21zM12 7.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  chevron: 'M6 9l6 6 6-6',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v5H5.500A1.500 1.500 0 0 1 4 16.500zM20 13h-3v5h1.500a1.500 1.500 0 0 0 1.500-1.500zM17 18c0 2-2 3-5 3',
  check: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6',
  doc: 'M7 3h7l4 4v14H7zM14 3v4h4M9.500 12h5M9.500 16h5',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  scale: 'M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
};

function Icon({ name, filled = false }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        d="M3.500 20.500l1.300-4.400a8.600 8.600 0 1 1 3.300 3.200z"
      />
      <path
        fill="currentColor"
        d="M8.800 7.600c.3-.4.9-.4 1.100 0l1 2.200c.1.3-.5 1-.6 1.200.7 1.500 1.900 2.600 3.400 3.300.3-.2.8-1 1.100-.9l2.100 1c.3.2.1 1.200-.4 1.700-.7.700-1.800.9-2.900.5-3.200-1-5.600-3.500-6.100-5.600-.3-1.300.4-2.500 1.300-3.400z"
      />
    </svg>
  );
}

export { Icon, WhatsAppIcon };
