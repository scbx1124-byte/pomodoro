import { useState, useEffect } from 'react';

export function useTimer() {
  const [state, setState] = useState<TimerState>({
    phase: 'idle',
    remainingSeconds: 0,
    totalSeconds: 0,
    running: false,
    completedFocusCount: 0,
  });

  useEffect(() => {
    window.api.getTimerState().then(setState);
    const unsubscribe = window.api.onTimerTick((newState) => {
      setState({ ...newState });
    });
    return unsubscribe;
  }, []);

  return { state };
}
