// Built-in car list, used when no backend address is set (see src/config.js).
//
// The real list lives in cars.json next to this file. Each car looks like this:
//   id         unique, lowercase, no spaces (used in the car's share link)
//   make, model, trim, year
//   condition  'Tokunbo' (UK used), 'Nigerian used' or 'Brand new'
//   body       'Sedan', 'SUV', 'Pickup', 'Minivan' or 'Hatchback'
//   price      number only, in naira
//   photos     files in public/cars, for example ['cars/camry-2013.jpg']
//   sold       true shows a "Sold" label and turns off payment
//   sample     true marks an example car; delete it for a real car
//   featured   true shows the car under "Featured cars"
//   isNew      true shows the car under "New arrivals"
//
// Once the Django backend is running, cars are managed in its admin instead.

import cars from './cars.json';

export default cars;
