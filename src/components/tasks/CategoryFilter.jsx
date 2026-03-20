import React, { useState } from 'react';
import { useTasks } from '../../context/TaskContext.jsx';

const CategoryFilter = () => {
  const { categories, selectedCategory, setSelectedCategory, deleteCategory, allTasks } = useTasks();
  const [confirmDelete, setConfirmDelete] = useState(null);

  const getCount = (cat) => allTasks.filter((t) => t.category === cat).length;
  const totalCount = allTasks.length;

  const handleDelete = (cat) => {
    deleteCategory(cat);
    setConfirmDelete(null);
  };

  return (
    <nav aria-label="Filtrer par catégorie" className="flex flex-col gap-2">
      <h2 className="font-black font-heading text-base uppercase tracking-wider mb-1">Catégories</h2>

      {/* Toutes les tâches */}
      <button
        type="button"
        className={`flex items-center justify-between w-full px-3 py-2 border-2 border-black text-sm font-bold font-heading transition-all
          ${!selectedCategory ? 'bg-black text-white shadow-none translate-x-[2px] translate-y-[2px]' : 'bg-white hover:bg-gray-50 shadow-memphis'}`}
        onClick={() => setSelectedCategory(null)}
      >
        <span>Toutes</span>
        <span className={`text-xs px-1.5 py-0.5 border border-current ${!selectedCategory ? 'border-white' : 'border-black'}`}>
          {totalCount}
        </span>
      </button>

      {/* Liste des catégories */}
      {categories.map((cat) => (
        <div key={cat} className="flex gap-1">
          <button
            type="button"
            className={`flex-1 flex items-center justify-between px-3 py-2 border-2 border-black text-sm font-bold font-heading transition-all
              ${selectedCategory === cat ? 'bg-black text-white shadow-none translate-x-[2px] translate-y-[2px]' : 'bg-white hover:bg-gray-50 shadow-memphis'}`}
            onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
          >
            <span className="truncate text-left">{cat}</span>
            <span className={`text-xs px-1 border border-current shrink-0 ml-1 ${selectedCategory === cat ? 'border-white' : 'border-black'}`}>
              {getCount(cat)}
            </span>
          </button>

          {/* Suppression catégorie */}
          {confirmDelete === cat ? (
            <div className="flex gap-0.5">
              <button
                type="button"
                className="px-2 border-2 border-black bg-red-500 text-white font-bold text-xs hover:bg-red-600 transition-colors"
                onClick={() => handleDelete(cat)}
                aria-label={`Confirmer la suppression de ${cat}`}
              >
                ✓
              </button>
              <button
                type="button"
                className="px-2 border-2 border-black bg-white font-bold text-xs hover:bg-gray-100 transition-colors"
                onClick={() => setConfirmDelete(null)}
                aria-label="Annuler"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="px-2 border-2 border-black bg-white font-bold text-sm hover:bg-red-100 transition-colors"
              onClick={() => setConfirmDelete(cat)}
              aria-label={`Supprimer la catégorie ${cat}`}
            >
              ×
            </button>
          )}
        </div>
      ))}

      {categories.length === 0 && (
        <p className="text-xs text-gray-400 italic px-1">Aucune catégorie créée</p>
      )}
    </nav>
  );
};

export default CategoryFilter;
