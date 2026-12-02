import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import CarSection from './components/CarSection.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import Inventory from './components/Inventory.jsx';
import CarDetails from './components/CarDetails.jsx';
import Inspection from './components/Inspection.jsx';
import Sell from './components/Sell.jsx';
import Faq from './components/Faq.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { WhatsAppIcon } from './components/Icons.jsx';
import useCarLink from './hooks/useCarLink.js';
import useCars from './hooks/useCars.js';
import useFavorites from './hooks/useFavorites.js';
import { emptyFilters } from './data/options.js';
import { generalMessage, whatsappLink } from './utils/messages.js';

function App() {
  const { cars, status } = useCars();
  const { savedIds, toggleSaved } = useFavorites();
  const [filters, setFilters] = useState(emptyFilters);
  const [bookingId, setBookingId] = useState('');
  const { carId, openCar, closeCar, leaveCar } = useCarLink();
  const openedCar = cars.find((car) => car.id === carId);

  const featuredCars = cars.filter((car) => car.featured).slice(0, 8);
  const newCars = cars.filter((car) => car.isNew).slice(0, 8);

  function updateFilters(changes) {
    setFilters((current) => ({ ...current, ...changes }));
  }

  function showInventory() {
    document.getElementById('inventory')?.scrollIntoView();
  }

  function bookCar(id) {
    setBookingId(id);
    leaveCar('inspection');
  }

  return (
    <>
      <a className="skip-link" href="#inventory">
        Skip to cars
      </a>
      <Header />
      <main>
        <Hero cars={cars} filters={filters} onChange={updateFilters} onSearch={showInventory} />
        <CarSection
          id="featured"
          title="Featured cars"
          intro="Our pick of the cars on the lot right now."
          cars={featuredCars}
          status={status}
          savedIds={savedIds}
          onSave={toggleSaved}
          onView={openCar}
          linkHref="#inventory"
          linkLabel="View all cars"
        />
        <WhyChoose />
        <CarSection
          id="new-arrivals"
          title="New arrivals"
          intro="Freshly listed cars, ready for their next owner."
          cars={newCars}
          status={status}
          savedIds={savedIds}
          onSave={toggleSaved}
          onView={openCar}
          linkHref="#inventory"
          linkLabel="See all cars"
          tinted
        />
        <Inventory
          cars={cars}
          status={status}
          filters={filters}
          savedIds={savedIds}
          onChange={updateFilters}
          onSave={toggleSaved}
          onView={openCar}
        />
        <Inspection cars={cars} selectedId={bookingId} onSelect={setBookingId} />
        <Sell />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />

      <a
        className="float-chat"
        href={whatsappLink(generalMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      {openedCar && (
        <CarDetails
          key={openedCar.id}
          car={openedCar}
          isSaved={savedIds.includes(openedCar.id)}
          onSave={toggleSaved}
          onClose={closeCar}
          onBook={bookCar}
        />
      )}
    </>
  );
}

export default App;
