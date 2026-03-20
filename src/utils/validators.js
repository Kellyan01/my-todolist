export const validateEmail = (email) => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  return Boolean(password && password.length >= 8);
};

export const validateRequired = (value) => {
  return Boolean(value && String(value).trim().length > 0);
};

export const validateUserForm = ({ nom, prenom, email, password }) => {
  const errors = {};
  if (!validateRequired(nom)) errors.nom = 'Le nom est requis';
  if (!validateRequired(prenom)) errors.prenom = 'Le prénom est requis';
  if (!validateEmail(email)) errors.email = 'Email invalide';
  if (password !== undefined && !validatePassword(password)) {
    errors.password = 'Le mot de passe doit contenir au moins 8 caractères';
  }
  return errors;
};

export const validateTaskForm = ({ title, date, status }) => {
  const errors = {};
  if (!validateRequired(title)) errors.title = 'Le titre est requis';
  if (!validateRequired(date)) errors.date = 'La date est requise';
  if (!validateRequired(status)) errors.status = 'Le statut est requis';
  return errors;
};
