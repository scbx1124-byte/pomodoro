import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTasks } from '../../hooks/useTasks';
import './TaskList.css';

export default function TaskList() {
  const { t } = useTranslation();
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [title, setTitle] = useState('');
  const [est, setEst] = useState(1);

  const handleAdd = async () => {
    if (!title.trim()) return;
    await addTask(title.trim(), est);
    setTitle('');
    setEst(1);
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="tasklist-container">
      <div className="tasklist-input-row">
        <input
          className="tasklist-input"
          placeholder={t('tasks.placeholder')}
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
        />
        <div className="tasklist-est-row">
          <span className="tasklist-est-label">{t('tasks.pomosLabel')}</span>
          <button onClick={() => setEst(Math.max(1, est - 1))}>-</button>
          <span className="tasklist-est-value">{est}</span>
          <button onClick={() => setEst(Math.min(20, est + 1))}>+</button>
        </div>
        <button className="tasklist-add-btn" onClick={handleAdd}>{t('tasks.add')}</button>
      </div>

      <div className="tasklist-section">
        <h3 className="tasklist-heading">{t('tasks.active')} ({activeTasks.length})</h3>
        {activeTasks.map(task => (
          <div key={task.id} className="task-item">
            <button className="task-checkbox" onClick={() => toggleTask(task.id)} />
            <div className="task-info">
              <span className="task-title">{task.title}</span>
              <span className="task-pomos">
                {task.completedPomodoros}/{task.estimatedPomodoros} {t('tasks.pomos')}
              </span>
            </div>
            <button className="task-delete" onClick={() => deleteTask(task.id)}>x</button>
          </div>
        ))}
        {activeTasks.length === 0 && (
          <p className="tasklist-empty">{t('tasks.noActive')}</p>
        )}
      </div>

      {completedTasks.length > 0 && (
        <div className="tasklist-section">
          <h3 className="tasklist-heading">{t('tasks.done')} ({completedTasks.length})</h3>
          {completedTasks.map(task => (
            <div key={task.id} className="task-item task-done">
              <button className="task-checkbox checked" onClick={() => toggleTask(task.id)}>✓</button>
              <div className="task-info">
                <span className="task-title done">{task.title}</span>
                <span className="task-pomos">
                  {task.completedPomodoros}/{task.estimatedPomodoros} {t('tasks.pomos')}
                </span>
              </div>
              <button className="task-delete" onClick={() => deleteTask(task.id)}>x</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
