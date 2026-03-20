import React from 'react';

/**
 * Composant générique pour les champs de formulaire.
 * Utilise type="textarea" pour afficher une zone de texte multiligne.
 * Pas d'attribut onXxx HTML inline — les handlers passent via props.
 */
const Input = ({ label, error, id, type = 'text', rows = 3, className = '', ...props }) => (
  <div className="flex flex-col gap-1">
    {label && (
      <label htmlFor={id} className="text-sm font-bold font-heading">
        {label}
      </label>
    )}

    {type === 'textarea' ? (
      <textarea
        id={id}
        rows={rows}
        className={`input-memphis resize-none ${error ? 'border-red-500' : 'border-black'} ${className}`}
        {...props}
      />
    ) : (
      <input
        id={id}
        type={type}
        className={`input-memphis ${error ? 'border-red-500' : 'border-black'} ${className}`}
        {...props}
      />
    )}

    {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
  </div>
);

export default Input;
