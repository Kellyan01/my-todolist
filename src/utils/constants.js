export const STORAGE_KEYS = {
  USERS: 'todoapp_users',
  TASKS_PREFIX: 'todoapp_tasks_',
  CATEGORIES_PREFIX: 'todoapp_categories_',
  SESSION: 'todoapp_session',
};

export const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'inprogress',
  DONE: 'done',
};

export const TASK_STATUS_LABELS = {
  [TASK_STATUS.TODO]: 'À faire',
  [TASK_STATUS.IN_PROGRESS]: 'En cours',
  [TASK_STATUS.DONE]: 'Fait',
};
