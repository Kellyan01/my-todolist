import React, { useState } from 'react';
import { useTasks } from '../../context/TaskContext.jsx';
import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';
import { validateTaskForm } from '../../utils/validators.js';
import { TASK_STATUS, TASK_STATUS_LABELS } from '../../utils/constants.js';

const TaskForm = ({ task, onClose }) => {
  const { createTask, updateTask, categories, addCategory } = useTasks();
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    category: task?.category || '',
    date: task?.date || '',
    status: task?.status || TASK_STATUS.TODO,
  });
  const [errors, setErrors] = useState({});
  const [newCategory, setNewCategory] = useState('');
  const [categoryError, setCategoryError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleAddCategory = () => {
    if (!newCategory.trim()) {
      setCategoryError('Entrez un nom de catégorie');
      return;
    }
    try {
      addCategory(newCategory.trim());
      setForm((prev) => ({ ...prev, category: newCategory.trim() }));
      setNewCategory('');
      setCategoryError('');
    } catch (err) {
      setCategoryError(err.message);
    }
  };

  const handleNewCategoryChange = (e) => {
    setNewCategory(e.target.value);
    setCategoryError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateTaskForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    if (task) {
      updateTask(task.id, form);
    } else {
      createTask(form);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <Input
        id="task-title"
        name="title"
        label="Titre *"
        value={form.title}
        onChange={handleChange}
        error={errors.title}
        placeholder="Ex : Préparer la présentation"
      />

      <Input
        id="task-description"
        name="description"
        type="textarea"
        label="Description"
        rows={3}
        value={form.description}
        onChange={handleChange}
        placeholder="Détails optionnels…"
      />

      {/* Sélection de catégorie */}
      <div className="flex flex-col gap-1">
        <label htmlFor="task-category" className="text-sm font-bold font-heading">
          Catégorie
        </label>
        <select
          id="task-category"
          name="category"
          value={form.category}
          onChange={handleChange}
          className="input-memphis"
        >
          <option value="">— Sans catégorie —</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Ajout inline d'une nouvelle catégorie */}
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <Input
            id="new-cat"
            label="Nouvelle catégorie"
            value={newCategory}
            onChange={handleNewCategoryChange}
            error={categoryError}
            placeholder="Nom…"
          />
        </div>
        <Button type="button" variant="secondary" onClick={handleAddCategory} className="shrink-0 mb-0.5">
          Ajouter
        </Button>
      </div>

      <Input
        id="task-date"
        name="date"
        type="date"
        label="Date *"
        value={form.date}
        onChange={handleChange}
        error={errors.date}
      />

      {/* Statut */}
      <div className="flex flex-col gap-1">
        <label htmlFor="task-status" className="text-sm font-bold font-heading">
          Statut *
        </label>
        <select
          id="task-status"
          name="status"
          value={form.status}
          onChange={handleChange}
          className={`input-memphis ${errors.status ? 'border-red-500' : 'border-black'}`}
        >
          {Object.entries(TASK_STATUS_LABELS).map(([val, label]) => (
            <option key={val} value={val}>
              {label}
            </option>
          ))}
        </select>
        {errors.status && <p className="text-red-500 text-xs font-medium">{errors.status}</p>}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary">
          {task ? 'Modifier la tâche' : 'Créer la tâche'}
        </Button>
        <Button type="button" variant="ghost" onClick={onClose}>
          Annuler
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
