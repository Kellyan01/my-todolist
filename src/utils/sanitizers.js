/**
 * Sanitizers — nettoyage des données à la frontière système/utilisateur.
 * React échappe automatiquement le JSX, mais on sanitize aussi à l'écriture
 * en localStorage pour éviter toute persistance de contenu malveillant.
 */

export const sanitizeText = (value) => {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 2000);
};

export const sanitizeShortText = (value) => {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 100);
};

export const sanitizeEmail = (value) => {
  if (typeof value !== 'string') return '';
  return value.trim().toLowerCase().slice(0, 254);
};
