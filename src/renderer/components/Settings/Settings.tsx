import { useEffect, useState } from 'react';
import './Settings.css';

export default function SettingsComponent() {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    window.api.getSettings().then(setSettings);
  }, []);

  if (!settings) return <div className="settings-loading">Loading...</div>;

  const update = async (partial: Partial<Settings>) => {
    const updated = await window.api.updateSettings(partial);
    setSettings(updated);
  };

  return (
    <div className="settings-container">
      <div className="settings-group">
        <h3 className="settings-heading">Durations (minutes)</h3>
        <SettingRow label="Focus" value={settings.focusDuration} min={1} max={120} onChange={v => update({ focusDuration: v })} />
        <SettingRow label="Short Break" value={settings.shortBreakDuration} min={1} max={60} onChange={v => update({ shortBreakDuration: v })} />
        <SettingRow label="Long Break" value={settings.longBreakDuration} min={1} max={60} onChange={v => update({ longBreakDuration: v })} />
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">Long Break Interval</h3>
        <p className="settings-desc">Start a long break after every N focus sessions</p>
        <SettingRow label="Interval" value={settings.longBreakInterval} min={1} max={10} onChange={v => update({ longBreakInterval: v })} />
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">Notifications</h3>
        <label className="settings-toggle">
          <span>Timer completion alerts</span>
          <input
            type="checkbox"
            checked={settings.notificationEnabled}
            onChange={e => update({ notificationEnabled: e.target.checked })}
          />
        </label>
      </div>
    </div>
  );
}

function SettingRow({ label, value, min, max, onChange }: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="setting-row">
      <span className="setting-label">{label}</span>
      <div className="setting-control">
        <button onClick={() => onChange(Math.max(min, value - 1))}>-</button>
        <span className="setting-value">{value}</span>
        <button onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </div>
    </div>
  );
}
