import { useState, useEffect, useMemo } from 'react';

export const GITHUB_USERNAME = 'its-bismay';

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

/** Fetches current-year GitHub contribution days and active-day count for the portfolio profile. */
export function useGitHubActivity() {
  const currentYear = new Date().getFullYear();
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${currentYear}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Failed to load GitHub activity');
        const data: ContributionApiResponse = await res.json();
        const yearDays = Array.isArray(data.contributions) ? data.contributions : [];
        if (yearDays.length === 0) throw new Error('No contribution entries returned');

        setDays(yearDays);
        const total =
          typeof data.total?.[String(currentYear)] === 'number'
            ? data.total[String(currentYear)]
            : yearDays.reduce((sum, entry) => sum + entry.count, 0);
        setTotalContributions(total);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadContributions();
    return () => controller.abort();
  }, [currentYear]);

  const activeDays = useMemo(
    () => (days.length > 0 ? days.filter((day) => day.count > 0).length : null),
    [days]
  );

  return { currentYear, days, activeDays, totalContributions, loading, error };
}
