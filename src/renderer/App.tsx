import { useState } from 'react';
import Timer from './components/Timer/Timer';
import TaskList from './components/TaskList/TaskList';
import Stats from './components/Stats/Stats';
import Settings from './components/Settings/Settings';
import './styles/global.css';

type Tab = 'timer' | 'tasks' | 'stats' | 'settings';

export default function App() {
  const [tab, setTab] = useState<Tab>('timer');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'timer', label: 'Timer' },
    { key: 'tasks', label: 'Tasks' },
    { key: 'stats', label: 'Stats' },
    { key: 'settings', label: 'Settings' },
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
      }}>
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 10,
              background: tab === t.key ? 'var(--color-primary)' : 'transparent',
              color: tab === t.key ? '#fff' : 'var(--color-text-muted)',
              fontSize: 14,
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
          >
            {t.label}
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
