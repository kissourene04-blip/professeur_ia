import { useState, useEffect } from 'react';
import { fetchLecons } from '../services/leconService';

export function useLecon() {
  const [lecons, setLecons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchLecons();
      setLecons(data);
      setLoading(false);
    }

    load();
  }, []);

  return { lecons, loading };
}
