function resolveApiBase() {
  const raw = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
  if (!raw) return '/api/tasks';
  if (raw.endsWith('/api/tasks')) return raw;
  if (raw.endsWith('/api')) return `${raw}/tasks`;
  return `${raw}/api/tasks`;
}

const API_BASE = resolveApiBase();

async function handleResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }

  if (!isJson || data === null) {
    throw new Error(
      'Server returned an invalid response. Make sure VITE_API_URL points to your running backend API.'
    );
  }

  return data;
}

export async function fetchTasks() {
  const res = await fetch(API_BASE);
  const data = await handleResponse(res);
  if (!Array.isArray(data)) {
    throw new Error(
      'Unexpected response format from server. Make sure VITE_API_URL points to your backend API.'
    );
  }
  return data;
}

export async function createTask(taskData) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(taskData),
  });
  const data = await handleResponse(res);
  if (!data || typeof data !== 'object' || !data._id) {
    throw new Error('Unexpected response when creating task.');
  }
  return data;
}

export async function updateTask(id, updates) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  const data = await handleResponse(res);
  if (!data || typeof data !== 'object' || !data._id) {
    throw new Error('Unexpected response when updating task.');
  }
  return data;
}

export async function deleteTask(id) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(res);
}
