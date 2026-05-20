import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Settings.css';

export default function SettingsComponent() {
  const { t, i18n } = useTranslation();
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    window.api.getSettings().then(setSettings);
  }, []);

  if (!settings) return <div className="settings-loading">{t('settings.loading')}</div>;

  const update = async (partial: Partial<Settings>) => {
    const updated = await window.api.updateSettings(partial);
    setSettings(updated);
  };

  const cycleLanguage = () => {
    const next: Record<string, 'en' | 'zh' | 'ja'> = { en: 'zh', zh: 'ja', ja: 'en' };
    const lang = next[settings.language] || 'en';
    i18n.changeLanguage(lang);
    update({ language: lang });
  };

  return (
    <div className="settings-container">
      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.durations')}</h3>
        <SettingRow label={t('settings.focus')} value={settings.focusDuration} min={1} max={120} onChange={v => update({ focusDuration: v })} />
        <SettingRow label={t('settings.shortBreak')} value={settings.shortBreakDuration} min={1} max={60} onChange={v => update({ shortBreakDuration: v })} />
        <SettingRow label={t('settings.longBreak')} value={settings.longBreakDuration} min={1} max={60} onChange={v => update({ longBreakDuration: v })} />
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.longBreakInterval')}</h3>
        <p className="settings-desc">{t('settings.longBreakDesc')}</p>
        <SettingRow label={t('settings.interval')} value={settings.longBreakInterval} min={1} max={10} onChange={v => update({ longBreakInterval: v })} />
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.notifications')}</h3>
        <label className="settings-toggle">
          <span>{t('settings.notificationDesc')}</span>
          <input
            type="checkbox"
            checked={settings.notificationEnabled}
            onChange={e => update({ notificationEnabled: e.target.checked })}
          />
        </label>
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.language')}</h3>
        <div className="setting-row">
          <span className="setting-label">{t(`lang.${settings.language}`)}</span>
          <button className="lang-cycle-btn" onClick={cycleLanguage}>
            {t(`lang.${settings.language}`)} →
          </button>
        </div>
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
