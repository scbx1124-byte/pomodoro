import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LangToggle from '../LangToggle/LangToggle';
import './Timer.css';

export default function Timer() {
  const { t } = useTranslation();
  const [timerState, setTimerState] = useState<TimerState>({
    phase: 'idle',
    remainingSeconds: 0,
    totalSeconds: 0,
    running: false,
    completedFocusCount: 0,
  });
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    window.api.getTimerState().then(setTimerState);
    window.api.getSettings().then(setSettings);
    const unsub = window.api.onTimerTick((s) => setTimerState({ ...s }));
    return unsub;
  }, []);

  const mins = Math.floor(timerState.remainingSeconds / 60);
  const secs = timerState.remainingSeconds % 60;
  const progress = timerState.totalSeconds > 0
    ? (timerState.remainingSeconds / timerState.totalSeconds) * 100
    : 0;
  const circumference = 2 * Math.PI * 110;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const phaseLabel = timerState.phase === 'focus' ? t('timer.phase.focus')
    : timerState.phase === 'shortBreak' ? t('timer.phase.shortBreak')
    : timerState.phase === 'longBreak' ? t('timer.phase.longBreak')
    : t('timer.phase.ready');

  const accentColor = timerState.phase === 'focus' ? 'var(--color-focus)'
    : timerState.phase === 'shortBreak' ? 'var(--color-short-break)'
    : timerState.phase === 'longBreak' ? 'var(--color-long-break)'
    : 'var(--color-text-muted)';

  return (
    <div className="timer-container">
      <LangToggle />
      <div className="timer-ring">
        <svg width="260" height="260" viewBox="0 0 260 260">
          <circle
            cx="130" cy="130" r="110"
            fill="none"
            stroke="var(--color-surface)"
            strokeWidth="10"
          />
          <circle
            cx="130" cy="130" r="110"
            fill="none"
            stroke={accentColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 130 130)"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="timer-center">
          <div className="timer-phase">{phaseLabel}</div>
          <div className="timer-time">
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <div className="timer-session">
            #{timerState.completedFocusCount + 1}
          </div>
        </div>
      </div>

      <div className="timer-controls">
        {timerState.phase === 'idle' && (
          <button className="btn-start" onClick={() => window.api.startFocus()}>
            {t('timer.startFocus')}
          </button>
        )}
        {timerState.phase !== 'idle' && (
          <>
            {timerState.running ? (
              <button className="btn-pause" onClick={() => window.api.pauseTimer()}>
                {t('timer.pause')}
              </button>
            ) : (
              <button className="btn-resume" onClick={() => window.api.resumeTimer()}>
                {t('timer.resume')}
              </button>
            )}
            <button className="btn-stop" onClick={() => window.api.stopTimer()}>
              {t('timer.stop')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
