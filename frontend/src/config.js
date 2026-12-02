// Business details used across the whole site. Change them here only.

const business = {
  name: 'Kaystech Autos',
  rcNumber: '9803772',
  email: 'kaystechautos02@gmail.com',
  // WhatsApp number: country code first, digits only (no + and no leading 0).
  whatsapp: '2349055837928',
  phones: [
    { label: '0905 583 7928', tel: '+2349055837928' },
    { label: '0708 428 0524', tel: '+2347084280524' },
    { label: '0812 149 9170', tel: '+2348121499170' },
  ],
  locations: [
    {
      id: 'ilupeju',
      name: 'Ilupeju Street',
      address: '22B Ilupeju Street, off AIT Road, Ilapo, Okofilling, Alimosho, Alagbado, Lagos',
    },
    {
      id: 'church',
      name: 'Church Avenue',
      address: '59 Church Avenue, off AIT Road, Ilapo, Okofilling, Alimosho, Alagbado, Lagos',
    },
  ],
};

// Backend address. Leave empty to use the built-in cars in src/data/cars.json.
// To use the Django backend, create frontend/.env with:
//   VITE_API_URL=https://your-backend-address.com
const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

// Zoho Forms: paste each form's public link between the quotes.
// While a link is empty, the site shows its own form and sends it to WhatsApp.
const zoho = {
  inspectionFormUrl: '',
  enquiryFormUrl: '',
};

// Paystack is switched off until the payment phase. Set enabled to true and
// add the payment link logic in src/components/CarDetails.jsx.
const paystack = {
  enabled: false,
};

const developer = {
  name: 'KahfTech',
  whatsapp: '2347068395592',
};

export { business, apiUrl, zoho, paystack, developer };
