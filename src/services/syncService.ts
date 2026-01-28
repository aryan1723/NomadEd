import type { Todo, Note, StudySession, SyncData } from '@/types/types';
import * as api from '@/db/api';

const SYNC_KEY = 'lms_sync_data';

// Get local data from localStorage
export function getLocalData(): SyncData {
  const stored = localStorage.getItem(SYNC_KEY);
  if (!stored) {
    return {
      todos: [],
      notes: [],
      studySessions: [],
      lastSyncTime: new Date().toISOString(),
    };
  }
  return JSON.parse(stored);
}

// Save local data to localStorage
export function saveLocalData(data: SyncData): void {
  localStorage.setItem(SYNC_KEY, JSON.stringify(data));
}

// Sync local data to cloud
export async function syncToCloud(userId: string): Promise<void> {
  const localData = getLocalData();

  // Sync todos
  for (const todo of localData.todos) {
    if (!todo.id.startsWith('local_')) {
      continue; // Already synced
    }

    const { id, ...todoData } = todo;
    await api.createTodo({ ...todoData, user_id: userId });
  }

  // Sync notes
  for (const note of localData.notes) {
    if (!note.id.startsWith('local_')) {
      continue; // Already synced
    }

    const { id, ...noteData } = note;
    await api.createNote({ ...noteData, user_id: userId });
  }

  // Sync study sessions
  for (const session of localData.studySessions) {
    if (!session.id.startsWith('local_')) {
      continue; // Already synced
    }

    const { id, ...sessionData } = session;
    await api.createStudySession({ ...sessionData, user_id: userId });
  }

  // Fetch fresh data from cloud
  const [cloudTodos, cloudNotes, cloudSessions] = await Promise.all([
    api.getTodos(userId),
    api.getNotes(userId),
    api.getStudySessions(userId),
  ]);

  // Update local data with cloud data
  const syncedData: SyncData = {
    todos: cloudTodos,
    notes: cloudNotes,
    studySessions: cloudSessions,
    lastSyncTime: new Date().toISOString(),
  };

  saveLocalData(syncedData);
}

// Sync cloud data to local
export async function syncFromCloud(userId: string): Promise<void> {
  const [todos, notes, sessions] = await Promise.all([
    api.getTodos(userId),
    api.getNotes(userId),
    api.getStudySessions(userId),
  ]);

  const syncData: SyncData = {
    todos,
    notes,
    studySessions: sessions,
    lastSyncTime: new Date().toISOString(),
  };

  saveLocalData(syncData);
}

// Add local todo
export function addLocalTodo(todo: Omit<Todo, 'id' | 'created_at' | 'updated_at'>): Todo {
  const localData = getLocalData();
  const newTodo: Todo = {
    ...todo,
    id: `local_${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  localData.todos.push(newTodo);
  saveLocalData(localData);
  return newTodo;
}

// Update local todo
export function updateLocalTodo(id: string, updates: Partial<Todo>): void {
  const localData = getLocalData();
  const index = localData.todos.findIndex((t) => t.id === id);
  if (index !== -1) {
    localData.todos[index] = {
      ...localData.todos[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    saveLocalData(localData);
  }
}

// Delete local todo
export function deleteLocalTodo(id: string): void {
  const localData = getLocalData();
  localData.todos = localData.todos.filter((t) => t.id !== id);
  saveLocalData(localData);
}

// Add local note
export function addLocalNote(note: Omit<Note, 'id' | 'created_at' | 'updated_at'>): Note {
  const localData = getLocalData();
  const newNote: Note = {
    ...note,
    id: `local_${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  localData.notes.push(newNote);
  saveLocalData(localData);
  return newNote;
}

// Update local note
export function updateLocalNote(id: string, updates: Partial<Note>): void {
  const localData = getLocalData();
  const index = localData.notes.findIndex((n) => n.id === id);
  if (index !== -1) {
    localData.notes[index] = {
      ...localData.notes[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    saveLocalData(localData);
  }
}

// Delete local note
export function deleteLocalNote(id: string): void {
  const localData = getLocalData();
  localData.notes = localData.notes.filter((n) => n.id !== id);
  saveLocalData(localData);
}

// Add local study session
export function addLocalStudySession(
  session: Omit<StudySession, 'id' | 'created_at'>
): StudySession {
  const localData = getLocalData();
  const newSession: StudySession = {
    ...session,
    id: `local_${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  localData.studySessions.push(newSession);
  saveLocalData(localData);
  return newSession;
}
