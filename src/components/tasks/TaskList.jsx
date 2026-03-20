import React, { useState } from 'react';
import { useTasks } from '../../context/TaskContext.jsx';
import TaskCard from './TaskCard.jsx';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import TaskForm from './TaskForm.jsx';
import { TASK_STATUS, TASK_STATUS_LABELS } from '../../utils/constants.js';

const TaskList = () => {
  const { tasks, selectedCategory } = useTasks();
  const [showCreate, setShowCreate] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  const displayedTasks =
    statusFilter === 'all' ? tasks : tasks.filter((t) => t.status === statusFilter);

  const statusButtons = [
    { value: 'all', label: 'Tous' },
    ...Object.entries(TASK_STATUS_LABELS).map(([val, label]) => ({ value: val, label })),
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* En-tête */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-black font-heading">
          {selectedCategory || 'Toutes les tâches'}
          <span className="ml-2 text-base font-medium text-gray-400">({displayedTasks.length})</span>
        </h1>
        <Button variant="primary" onClick={() => setShowCreate(true)}>
          + Nouvelle tâche
        </Button>
      </div>

      {/* Filtres par statut */}
      <div className="flex gap-2 flex-wrap" role="group" aria-label="Filtrer par statut">
        {statusButtons.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`px-3 py-1.5 border-2 border-black text-sm font-bold font-heading transition-all
              ${statusFilter === value
                ? 'bg-black text-white shadow-none translate-x-[2px] translate-y-[2px]'
                : 'bg-white hover:bg-gray-50 shadow-memphis'}`}
            onClick={() => setStatusFilter(value)}
            aria-pressed={statusFilter === value}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grille de tâches */}
      {displayedTasks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <div className="card-memphis p-12 text-center">
          <div className="w-12 h-12 bg-memphis-yellow border-2 border-black rotate-12 mx-auto mb-4" />
          <p className="font-bold font-heading text-gray-600">Aucune tâche trouvée</p>
          <p className="text-sm text-gray-400 mt-1">
            {statusFilter === 'all' ? 'Commencez par créer une tâche !' : 'Aucune tâche avec ce statut.'}
          </p>
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nouvelle tâche">
        <TaskForm onClose={() => setShowCreate(false)} />
      </Modal>
    </div>
  );
};

export default TaskList;
