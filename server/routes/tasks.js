const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

const router = express.Router();

// Helper to parse YYYY-MM-DD safely without shifting a day due to local timezone
function parseDueDate(value) {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

// GET /api/tasks - list tasks (supports optional status, subject, search query params)
router.get('/', async (req, res) => {
  try {
    const { status, subject, search } = req.query;
    const filter = {};

    if (status === 'pending') {
      filter.completed = false;
    } else if (status === 'done') {
      filter.completed = true;
    }

    if (subject && subject !== 'all') {
      filter.subject = subject;
    }

    if (search && search.trim() !== '') {
      const term = search.trim();
      filter.$or = [
        { title: { $regex: term, $options: 'i' } },
        { note: { $regex: term, $options: 'i' } },
        { subject: { $regex: term, $options: 'i' } },
      ];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    // Pending tasks first, then soonest due date (tasks with no date last)
    tasks.sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      if (a.dueDate && b.dueDate) {
        return a.dueDate - b.dueDate;
      }
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return b.createdAt - a.createdAt;
    });

    res.json(tasks);
  } catch (err) {
    console.error('Error fetching tasks:', err.message);
    res.status(500).json({ message: 'Could not load tasks' });
  }
});

// POST /api/tasks - create a new task
router.post('/', async (req, res) => {
  try {
    const { title, subject, dueDate, priority, note } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const task = await Task.create({
      title: title.trim(),
      subject: subject && subject.trim() ? subject.trim() : 'General',
      dueDate: parseDueDate(dueDate),
      priority: ['low', 'medium', 'high'].includes(priority) ? priority : 'medium',
      note: note ? note.trim() : '',
    });

    res.status(201).json(task);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    console.error('Error creating task:', err.message);
    res.status(500).json({ message: 'Could not add task' });
  }
});

// PUT /api/tasks/:id - update task details or completed state
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid task id' });
    }

    const updates = {};

    if (req.body.title !== undefined) {
      if (!req.body.title.trim()) {
        return res.status(400).json({ message: 'Task title cannot be empty' });
      }
      updates.title = req.body.title.trim();
    }

    if (req.body.subject !== undefined) {
      updates.subject = req.body.subject.trim() || 'General';
    }

    if (req.body.dueDate !== undefined) {
      updates.dueDate = parseDueDate(req.body.dueDate);
    }

    if (req.body.priority !== undefined && ['low', 'medium', 'high'].includes(req.body.priority)) {
      updates.priority = req.body.priority;
    }

    if (req.body.note !== undefined) {
      updates.note = req.body.note.trim();
    }

    if (typeof req.body.completed === 'boolean') {
      updates.completed = req.body.completed;
    }

    const updated = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    console.error('Error updating task:', err.message);
    res.status(500).json({ message: 'Could not update task' });
  }
});

// DELETE /api/tasks/:id - remove a task
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid task id' });
    }

    const deleted = await Task.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted', id: deleted._id });
  } catch (err) {
    console.error('Error deleting task:', err.message);
    res.status(500).json({ message: 'Could not delete task' });
  }
});

module.exports = router;
