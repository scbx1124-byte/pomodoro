import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Timer from './components/Timer/Timer';
import TaskList from './components/TaskList/TaskList';
import Stats from './components/Stats/Stats';
import Settings from './components/Settings/Settings';
import './i18n';
import './styles/global.css';

type Tab = 'timer' | 'tasks' | 'stats' | 'settings';

export default function App() {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState<Tab>('timer');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    window.api.getSettings()
      .then(s => i18n.changeLanguage(s.language))
      .catch(() => { /* use default 'en' */ })
      .finally(() => setReady(true));
  }, []);

  if (!ready) return <div className="app-loading" />;

  const tabs: { key: Tab; label: string }[] = [
    { key: 'timer', label: t('tabs.timer') },
    { key: 'tasks', label: t('tabs.tasks') },
    { key: 'stats', label: t('tabs.stats') },
    { key: 'settings', label: t('tabs.settings') },
  ];

  return (
    <>
      <nav style={{
        display: 'flex',
        gap: 4,
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius)',
        padding: 4,
        width: '100%',
        maxWidth: 380,
        boxShadow: 'var(--shadow-card)',
      }}>
        {tabs.map(tabItem => (
          <button
            key={tabItem.key}
            onClick={() => setTab(tabItem.key)}
            style={{
              flex: 1,
              padding: '10px 12px',
              borderRadius: 13,
              background: tab === tabItem.key ? 'var(--color-primary)' : 'transparent',
              color: tab === tabItem.key ? '#fff' : 'var(--color-text-muted)',
              fontSize: 14,
              fontWeight: 700,
              transition: 'all 0.2s',
              boxShadow: tab === tabItem.key ? '0 4px 0 #45A501' : 'none',
              transform: tab === tabItem.key ? 'none' : 'none',
            }}
          >
            {tabItem.label}
          </button>
        ))}
      </nav>
      {tab === 'timer' && <Timer />}
      {tab === 'tasks' && <TaskList />}
      {tab === 'stats' && <Stats />}
      {tab === 'settings' && <Settings />}
    </>
  );
}
