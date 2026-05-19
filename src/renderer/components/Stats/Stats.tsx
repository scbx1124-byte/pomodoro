import { useEffect, useState } from 'react';
import './Stats.css';

export default function Stats() {
  const [range, setRange] = useState<'week' | 'month' | 'all'>('week');
  const [records, setRecords] = useState<TimerRecord[]>([]);

  useEffect(() => {
    window.api.getRecords(range).then(setRecords);
  }, [range]);

  const focusRecords = records.filter(r => r.type === 'focus');
  const totalFocus = focusRecords.length;
  const totalFocusMinutes = focusRecords.reduce((sum, r) => sum + r.duration, 0);
  const completedFocus = focusRecords.filter(r => !r.interrupted).length;
  const completionRate = totalFocus > 0 ? Math.round((completedFocus / totalFocus) * 100) : 0;

  const dailyMap = new Map<string, number>();
  focusRecords.forEach(r => {
    const day = r.completedAt.slice(0, 10);
    dailyMap.set(day, (dailyMap.get(day) || 0) + 1);
  });
  const dailyEntries = [...dailyMap.entries()].sort().reverse();
  const maxCount = Math.max(...dailyEntries.map(([, c]) => c), 1);

  const hours = Math.floor(totalFocusMinutes / 60);
  const mins = totalFocusMinutes % 60;

  return (
    <div className="stats-container">
      <div className="stats-range-row">
        {(['week', 'month', 'all'] as const).map(r => (
          <button
            key={r}
            className={`stats-range-btn ${range === r ? 'active' : ''}`}
            onClick={() => setRange(r)}
          >
            {r === 'week' ? 'Week' : r === 'month' ? 'Month' : 'All'}
          </button>
        ))}
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <span className="stat-value">{totalFocus}</span>
          <span className="stat-label">Sessions</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{hours}h {mins}m</span>
          <span className="stat-label">Focus Time</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{completionRate}%</span>
          <span className="stat-label">Completion</span>
        </div>
      </div>

      <div className="stats-daily">
        <h3 className="stats-heading">Daily Breakdown</h3>
        {dailyEntries.map(([day, count]) => (
          <div key={day} className="stats-daily-row">
            <span className="stats-day">{day}</span>
            <div className="stats-bar-track">
              <div
                className="stats-bar-fill"
                style={{ width: `${(count / maxCount) * 100}%` }}
              />
            </div>
            <span className="stats-count">{count}</span>
          </div>
        ))}
        {dailyEntries.length === 0 && (
          <p className="stats-empty">No focus sessions yet.</p>
        )}
      </div>
    </div>
  );
}
