import { useEffect, useMemo, useState } from 'react';
import { createTask, deleteTask, fetchTasks, updateTask } from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  const [statusFilter, setStatusFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [searchText, setSearchText] = useState('');

  async function loadTasks() {
    try {
      setError('');
      const data = await fetchTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err?.message && !err.message.toLowerCase().includes('failed to fetch')
          ? err.message
          : 'Could not connect to the server. Make sure the backend and MongoDB are running (and VITE_API_URL is set in production).'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSave(formData) {
    setSaving(true);
    setError('');
    try {
      if (editingTask) {
        const updated = await updateTask(editingTask._id, formData);
        setTasks((prev) =>
          prev.map((t) => (t._id === updated._id ? updated : t))
        );
        setEditingTask(null);
      } else {
        const created = await createTask(formData);
        setTasks((prev) => [created, ...prev]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(task) {
    setError('');
    try {
      const updated = await updateTask(task._id, {
        completed: !task.completed,
      });
      setTasks((prev) =>
        prev.map((t) => (t._id === updated._id ? updated : t))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(task) {
    const confirmed = window.confirm(`Delete "${task.title}"?`);
    if (!confirmed) return;

    setError('');
    try {
      await deleteTask(task._id);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
      if (editingTask && editingTask._id === task._id) {
        setEditingTask(null);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  const subjects = useMemo(() => {
    const unique = new Set(tasks.map((t) => t.subject).filter(Boolean));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [tasks]);

  const counts = useMemo(() => {
    const done = tasks.filter((t) => t.completed).length;
    return {
      total: tasks.length,
      pending: tasks.length - done,
      done,
    };
  }, [tasks]);
  const completionRate = counts.total
    ? Math.round((counts.done / counts.total) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    const term = searchText.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (statusFilter === 'pending' && task.completed) return false;
        if (statusFilter === 'done' && !task.completed) return false;
        if (subjectFilter !== 'all' && task.subject !== subjectFilter) return false;

        if (term) {
          const matchesTitle = (task.title || '').toLowerCase().includes(term);
          const matchesSubject = (task.subject || '').toLowerCase().includes(term);
          const matchesNote = (task.note || '').toLowerCase().includes(term);
          if (!matchesTitle && !matchesSubject && !matchesNote) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }
        if (a.dueDate && b.dueDate) {
          return a.dueDate.localeCompare(b.dueDate);
        }
        if (a.dueDate) return -1;
        if (b.dueDate) return 1;
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      });
  }, [tasks, statusFilter, subjectFilter, searchText]);

  const emptyMessage =
    tasks.length === 0
      ? 'No tasks added yet. Add your first assignment or lab above.'
      : 'No tasks match your current filter.';

  return (
    <main className="page">
      <header className="header">
        <div className="brand-mark" aria-hidden="true">📚</div>
        <div>
          <p className="header-kicker">YOUR STUDY SPACE</p>
          <h1>Student Task Tracker</h1>
          <p className="subtitle">Make room for your best work, one task at a time.</p>
        </div>
      </header>

      <section className="overview-card" aria-label="Task progress">
        <div className="overview-top">
          <div>
            <p className="overview-kicker">A LITTLE PROGRESS GOES A LONG WAY</p>
            <h2>{counts.total ? 'You’re finding your rhythm.' : 'Ready when you are.'}</h2>
          </div>
          <span className="completion-badge">✨ {completionRate}% complete</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Tasks completed"
          aria-valuenow={completionRate}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <span style={{ width: `${completionRate}%` }} />
        </div>
        <div className="overview-stats">
          <div className="overview-stat">
            <span className="overview-stat-icon">🗂️</span>
            <span><strong>{counts.total}</strong><small>Total tasks</small></span>
          </div>
          <div className="overview-stat">
            <span className="overview-stat-icon">🌱</span>
            <span><strong>{counts.pending}</strong><small>In progress</small></span>
          </div>
          <div className="overview-stat">
            <span className="overview-stat-icon">✅</span>
            <span><strong>{counts.done}</strong><small>Completed</small></span>
          </div>
        </div>
      </section>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" className="link-btn" onClick={loadTasks}>
            Retry
          </button>
        </div>
      )}

      <TaskForm
        editingTask={editingTask}
        onSave={handleSave}
        onCancel={() => setEditingTask(null)}
        saving={saving}
      />

      <section className="card">
        <div className="toolbar">
          <div className="status-tabs" role="group" aria-label="Filter by status">
            {['all', 'pending', 'done'].map((status) => (
              <button
                key={status}
                type="button"
                className={`tab-btn ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          <div className="toolbar-controls">
            <select
              aria-label="Filter by subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="all">All subjects</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>

            <input
              type="search"
              placeholder="Search tasks..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              aria-label="Search tasks"
            />
          </div>
        </div>

        <p className="summary-line">
          {counts.total} total &middot; {counts.pending} pending &middot; {counts.done} done
        </p>

        {loading ? (
          <div className="empty-state">
            <p>Loading tasks...</p>
          </div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={handleToggle}
            onEdit={(task) => {
              setEditingTask(task);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDelete={handleDelete}
            emptyMessage={emptyMessage}
          />
        )}
      </section>
    </main>
  );
}

export default App;
