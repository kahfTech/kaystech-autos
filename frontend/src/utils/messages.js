import { business, developer } from '../config.js';
import { carTitle, formatPrice } from './format.js';

function whatsappLink(message, number = business.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function emailLink(subject, body) {
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function describeCar(car) {
  const sample = car.sample ? ' (sample listing)' : '';
  return `${carTitle(car)}, ${car.condition}, listed at ${formatPrice(car.price)}${sample}`;
}

function paymentMessage(car) {
  return `Hello ${business.name}, I want to proceed to payment for the ${describeCar(car)}. Please confirm it is available and send me the account details.`;
}

function carQuestionMessage(car) {
  return `Hello ${business.name}, I am interested in the ${describeCar(car)}. Is it still available?`;
}

const generalMessage = `Hello ${business.name}, I saw your website and I have a question.`;

const hireDeveloperLink = whatsappLink(
  `Hello ${developer.name}, I saw the ${business.name} website and I want you to build a website for me.`,
  developer.whatsapp,
);

// Turns [['Name', 'Ada'], ['Note', '']] into message lines, skipping empty values.
function toLines(rows) {
  return rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
}

export {
  whatsappLink,
  emailLink,
  describeCar,
  paymentMessage,
  carQuestionMessage,
  generalMessage,
  hireDeveloperLink,
  toLines,
};
