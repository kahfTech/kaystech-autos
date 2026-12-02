import { useEffect, useState } from 'react';
import builtInCars from '../data/cars.js';
import { apiEnabled, fetchCars } from '../api/client.js';

// status is 'loading', 'ready' or 'error'.
// With a backend, the site shows only what the backend returns. If the backend
// cannot be reached it shows a message instead of made-up cars.
function useCars() {
  const [state, setState] = useState(
    apiEnabled ? { cars: [], status: 'loading' } : { cars: builtInCars, status: 'ready' },
  );

  useEffect(() => {
    if (!apiEnabled) return undefined;
    const controller = new AbortController();

    fetchCars(controller.signal)
      .then((cars) => setState({ cars, status: 'ready' }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ cars: [], status: 'error' });
      });

    return () => controller.abort();
  }, []);

  return state;
}

export default useCars;
