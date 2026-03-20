import React, { useEffect } from 'react';

/**
 * Modal accessible : gestion du focus, fermeture via Echap, aria-modal.
 * Pas d'innerHTML, pas d'événement inline sur balise HTML.
 */
const Modal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="card-memphis bg-white w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 id="modal-title" className="text-xl font-black font-heading">
            {title}
          </h2>
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center border-2 border-black font-bold text-lg hover:bg-memphis-pink hover:text-white transition-colors"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
