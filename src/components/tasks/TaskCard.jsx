import React, { useState } from 'react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import TaskForm from './TaskForm.jsx';
import TaskDetail from './TaskDetail.jsx';
import { useTasks } from '../../context/TaskContext.jsx';

/* Couleur de la pastille catégorie basée sur un hash du nom */
const CAT_COLORS = [
  'bg-memphis-pink text-white',
  'bg-memphis-blue text-white',
  'bg-memphis-green text-black',
  'bg-memphis-orange text-white',
  'bg-memphis-purple text-white',
  'bg-memphis-yellow text-black',
];

const getCatColor = (name) => {
  if (!name) return '';
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CAT_COLORS[Math.abs(hash) % CAT_COLORS.length];
};

const TaskCard = ({ task }) => {
  const { deleteTask } = useTasks();
  const [showEdit, setShowEdit] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formattedDate = new Date(task.date).toLocaleDateString('fr-FR');

  return (
    <>
      <article className="card-memphis p-4 flex flex-col gap-3 hover:-translate-x-px hover:-translate-y-px hover:shadow-memphis-lg transition-all duration-100">
        {/* En-tête */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold font-heading text-base leading-tight line-clamp-2">{task.title}</h3>
          <Badge status={task.status} />
        </div>

        {/* Catégorie */}
        {task.category && (
          <span className={`self-start text-xs font-bold px-2 py-0.5 border border-black ${getCatColor(task.category)}`}>
            {task.category}
          </span>
        )}

        {/* Date */}
        <p className="text-xs text-gray-500 font-medium">{formattedDate}</p>

        {/* Aperçu description */}
        {task.description && (
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{task.description}</p>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-dashed border-gray-200">
          <Button variant="ghost" className="text-xs px-3 py-1" onClick={() => setShowDetail(true)}>
            Détails
          </Button>
          <Button variant="secondary" className="text-xs px-3 py-1" onClick={() => setShowEdit(true)}>
            Modifier
          </Button>

          {!confirmDelete ? (
            <Button variant="danger" className="text-xs px-3 py-1" onClick={() => setConfirmDelete(true)}>
              Supprimer
            </Button>
          ) : (
            <div className="flex gap-1">
              <Button variant="danger" className="text-xs px-3 py-1" onClick={() => deleteTask(task.id)}>
                Confirmer
              </Button>
              <Button variant="ghost" className="text-xs px-2 py-1" onClick={() => setConfirmDelete(false)}>
                ✕
              </Button>
            </div>
          )}
        </div>
      </article>

      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)} title="Modifier la tâche">
        <TaskForm task={task} onClose={() => setShowEdit(false)} />
      </Modal>

      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Détails de la tâche">
        <TaskDetail task={task} />
      </Modal>
    </>
  );
};

export default TaskCard;
