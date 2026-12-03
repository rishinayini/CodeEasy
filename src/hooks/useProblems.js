import { useCallback, useEffect, useState } from 'react';
import { fetchProblems } from '../services/codeforces';

// Loads the problem catalog and exposes loading / error / success states.
export function useProblems() {
  const [state, setState] = useState({ status: 'loading', problems: [], error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    setState((current) => ({ ...current, status: 'loading', error: null }));

    fetchProblems()
      .then((problems) => {
        if (!ignore) setState({ status: 'success', problems, error: null });
      })
      .catch((error) => {
        if (!ignore) setState({ status: 'error', problems: [], error: error.message });
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, retry };
}
