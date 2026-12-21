import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  title: '',
  subject: '',
  dueDate: '',
  priority: 'medium',
  note: '',
};

const SUGGESTED_SUBJECTS = [
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'Software Engineering',
  'Web Development',
  'Mini Project',
  'General',
];

function TaskForm({ editingTask, onSave, onCancel, saving }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        subject: editingTask.subject || '',
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : '',
        priority: editingTask.priority || 'medium',
        note: editingTask.note || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [editingTask]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    setError('');
    const ok = await onSave({
      title: form.title.trim(),
      subject: form.subject.trim() || 'General',
      dueDate: form.dueDate || null,
      priority: form.priority,
      note: form.note.trim(),
    });

    if (ok && !editingTask) {
      setForm(EMPTY_FORM);
    }
  }

  return (
    <section className="card">
      <h2 className="section-title">{editingTask ? 'Edit task' : 'Add a task'}</h2>

      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-row">
          <div className="field field-grow">
            <label htmlFor="title">Task title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Complete OS lab record"
              value={form.title}
              onChange={handleChange}
              maxLength={120}
            />
          </div>

          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              list="subject-list"
              placeholder="e.g. DBMS"
              value={form.subject}
              onChange={handleChange}
              maxLength={50}
            />
            <datalist id="subject-list">
              {SUGGESTED_SUBJECTS.map((subj) => (
                <option key={subj} value={subj} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="dueDate">Due date</label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="field field-grow">
            <label htmlFor="note">Note (optional)</label>
            <input
              id="note"
              name="note"
              type="text"
              placeholder="e.g. Submit PDF on classroom portal"
              value={form.note}
              onChange={handleChange}
              maxLength={300}
            />
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving
              ? 'Saving...'
              : editingTask
                ? 'Save changes'
                : 'Add task'}
          </button>

          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={saving}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
