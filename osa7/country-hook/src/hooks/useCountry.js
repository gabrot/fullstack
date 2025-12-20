import { useEffect, useState } from 'react';

export const useCountry = (name) => {
  const [country, setCountry] = useState(null);
  useEffect(() => {
    if (!name) return;
    let cancelled = false;
    const fetchCountry = async () => {
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`
        );
        if (!res.ok) {
          if (!cancelled) setCountry(null);
          return;
        }
        const data = await res.json();
        if (!cancelled) setCountry(data[0] || null);
      } catch (e) {
        if (!cancelled) setCountry(null);
      }
    };
    fetchCountry();
    return () => {
      cancelled = true;
    };
  }, [name]);
  return country;
};

export default useCountry;
