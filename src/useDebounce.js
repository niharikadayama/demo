import { useState, useEffect } from 'react';

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timer to update the debounced value after the specified delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: Cancel the timer if the value changes before the delay expires
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Rerun the effect whenever the input value or delay changes

  return debouncedValue;
}
