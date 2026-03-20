import React from 'react';
import Badge from '../ui/Badge.jsx';

const TaskDetail = ({ task }) => {
  const formattedDate = new Date(task.date).toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const createdAt = new Date(task.createdAt).toLocaleDateString('fr-FR');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-black font-heading leading-tight">{task.title}</h3>
        <Badge status={task.status} className="shrink-0" />
      </div>

      {task.category && (
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Catégorie</p>
          <span className="inline-block px-3 py-1 border-2 border-black font-bold text-sm bg-memphis-yellow">
            {task.category}
          </span>
        </div>
      )}

      <div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Date</p>
        <p className="font-medium capitalize">{formattedDate}</p>
      </div>

      {task.description && (
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Description</p>
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-gray-700">{task.description}</p>
        </div>
      )}

      <div className="border-t-2 border-dashed border-gray-200 pt-3">
        <p className="text-xs text-gray-400">Tâche créée le {createdAt}</p>
      </div>
    </div>
  );
};

export default TaskDetail;
