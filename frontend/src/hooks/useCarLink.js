import { useEffect, useState } from 'react';

// Each car has its own link (for example #car/camry-2012) that can be shared.
// The phone's back button closes the car details.
function readCarId() {
  const match = window.location.hash.match(/^#car\/(.+)$/);
  return match ? match[1] : null;
}

function useCarLink() {
  const [carId, setCarId] = useState(readCarId);

  useEffect(() => {
    function handleChange() {
      setCarId(readCarId());
    }
    window.addEventListener('hashchange', handleChange);
    window.addEventListener('popstate', handleChange);
    return () => {
      window.removeEventListener('hashchange', handleChange);
      window.removeEventListener('popstate', handleChange);
    };
  }, []);

  function openCar(id) {
    window.history.pushState({ openedHere: true }, '', `#car/${id}`);
    setCarId(id);
  }

  function closeCar() {
    if (window.history.state?.openedHere) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setCarId(null);
  }

  // Closes the details and moves to another section of the page.
  function leaveCar(sectionId) {
    window.history.replaceState(null, '', `#${sectionId}`);
    setCarId(null);
    window.setTimeout(() => document.getElementById(sectionId)?.scrollIntoView(), 50);
  }

  return { carId, openCar, closeCar, leaveCar };
}

export default useCarLink;
