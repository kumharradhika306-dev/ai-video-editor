import { useEffect, useState } from 'react';
import { checkBackendHealth } from '../api/client.js';

// A custom hook: a function starting with "use" that bundles state + effects
// so any component can reuse the logic.
export function useBackendStatus() {
  const [state, setState] = useState({ status: 'checking', data: null });
  const [attempt, setAttempt] = useState(0);

  // useEffect runs after render. It re-runs whenever `attempt` changes.
  useEffect(() => {
    let cancelled = false; // ignore results if the component unmounts mid-request

    checkBackendHealth()
      .then((data) => {
        if (!cancelled) setState({ status: 'connected', data });
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', data: null });
      });

    // Cleanup function: runs before the next effect and on unmount.
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const recheck = () => {
    setState({ status: 'checking', data: null });
    setAttempt((n) => n + 1);
  };

  return { ...state, recheck };
}