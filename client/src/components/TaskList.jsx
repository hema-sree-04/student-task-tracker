const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDueDate(isoDate) {
  if (!isoDate) return '—';
  const [year, month, day] = isoDate.slice(0, 10).split('-');
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

function isOverdue(task) {
  if (task.completed || !task.dueDate) return false;
  return task.dueDate.slice(0, 10) < getTodayString();
}

function TaskList({ tasks, onToggle, onEdit, onDelete, emptyMessage }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="task-table">
        <thead>
          <tr>
            <th className="col-check">Done</th>
            <th>Task</th>
            <th className="col-subject">Subject</th>
            <th className="col-date">Due</th>
            <th className="col-priority">Priority</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const overdue = isOverdue(task);
            return (
              <tr key={task._id} className={task.completed ? 'row-done' : ''}>
                <td className="col-check">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task)}
                    aria-label={`Mark ${task.title} as ${task.completed ? 'pending' : 'done'}`}
                  />
                </td>

                <td data-label="Task">
                  <div className="task-title">{task.title}</div>
                  {task.note && <div className="task-note">{task.note}</div>}
                </td>

                <td className="col-subject" data-label="Subject">
                  {task.subject}
                </td>

                <td
                  className={`col-date ${overdue ? 'text-overdue' : ''}`}
                  data-label="Due"
                >
                  {formatDueDate(task.dueDate)}
                  {overdue && <span className="overdue-tag"> (overdue)</span>}
                </td>

                <td className="col-priority" data-label="Priority">
                  <span className={`priority priority-${task.priority}`}>
                    {task.priority}
                  </span>
                </td>

                <td className="col-actions">
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => onEdit(task)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="link-btn link-danger"
                    onClick={() => onDelete(task)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
