function formatPrice(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}

function formatMileage(km) {
  return km === 0 ? 'Zero mileage' : km.toLocaleString('en-NG') + ' km';
}

function carTitle(car) {
  return [car.year, car.make, car.model, car.trim].filter(Boolean).join(' ');
}

// Photos can be a file in public/cars ("cars/camry.jpg") or a full web address.
function photoUrl(path) {
  if (/^(https?:)?\/\//.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}

export { formatPrice, formatMileage, carTitle, photoUrl };
