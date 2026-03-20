import StorageService from './StorageService.js';
import CryptoService from './CryptoService.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { sanitizeText, sanitizeShortText } from '../utils/sanitizers.js';

/**
 * TaskService — CRUD des tâches et des catégories par utilisateur.
 */
const TaskService = {
  _taskKey(userId) {
    return STORAGE_KEYS.TASKS_PREFIX + userId;
  },

  _catKey(userId) {
    return STORAGE_KEYS.CATEGORIES_PREFIX + userId;
  },

  getTasks(userId) {
    return StorageService.get(this._taskKey(userId)) || [];
  },

  getCategories(userId) {
    return StorageService.get(this._catKey(userId)) || [];
  },

  addCategory(userId, name) {
    const clean = sanitizeShortText(name);
    if (!clean) throw new Error('Nom de catégorie invalide.');
    const cats = this.getCategories(userId);
    if (cats.includes(clean)) throw new Error('Cette catégorie existe déjà.');
    const updated = [...cats, clean];
    StorageService.set(this._catKey(userId), updated);
    return updated;
  },

  deleteCategory(userId, name) {
    const updated = this.getCategories(userId).filter((c) => c !== name);
    StorageService.set(this._catKey(userId), updated);
    return updated;
  },

  createTask(userId, { title, description, category, date, status }) {
    const task = {
      id: CryptoService.generateId(),
      title: sanitizeShortText(title),
      description: sanitizeText(description || ''),
      category: sanitizeShortText(category || ''),
      date,
      status,
      createdAt: new Date().toISOString(),
    };
    const tasks = this.getTasks(userId);
    tasks.push(task);
    StorageService.set(this._taskKey(userId), tasks);
    return task;
  },

  updateTask(userId, taskId, updates) {
    const tasks = this.getTasks(userId);
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index === -1) throw new Error('Tâche introuvable.');
    tasks[index] = {
      ...tasks[index],
      title: sanitizeShortText(updates.title ?? tasks[index].title),
      description: sanitizeText(updates.description ?? tasks[index].description),
      category: sanitizeShortText(updates.category ?? tasks[index].category),
      date: updates.date ?? tasks[index].date,
      status: updates.status ?? tasks[index].status,
    };
    StorageService.set(this._taskKey(userId), tasks);
    return tasks[index];
  },

  deleteTask(userId, taskId) {
    const tasks = this.getTasks(userId).filter((t) => t.id !== taskId);
    StorageService.set(this._taskKey(userId), tasks);
  },

  getTaskById(userId, taskId) {
    return this.getTasks(userId).find((t) => t.id === taskId) || null;
  },
};

export default TaskService;
