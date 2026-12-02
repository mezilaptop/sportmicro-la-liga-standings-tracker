import { useEffect, useState } from 'react';
import sportmicroClient from '../api/sportmicroClient';

interface Standing {
  team: string;
  points: number;
  // Add other fields as needed
}

const useStandings = (leagueId: string) => {
  const [standings, setStandings] = useState<Standing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStandings = async () => {
      try {
        const response = await sportmicroClient.get(`/standings?league_id=eq.${leagueId}`);
        setStandings(response.data);
      } catch (err) {
        setError('Failed to fetch standings');
      } finally {
        setLoading(false);
      }
    };
    fetchStandings();
  }, [leagueId]);

  const waitForNextUpdate = async () => {
    return new Promise<void>((resolve) => {
      const checkLoading = () => {
        if (!loading) resolve();
        else setTimeout(checkLoading, 100);
      };
      checkLoading();
    });
  };

  return { standings, loading, error, waitForNextUpdate };
};

export default useStandings;