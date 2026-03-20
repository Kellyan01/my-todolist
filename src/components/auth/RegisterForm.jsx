import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';
import { validateUserForm } from '../../utils/validators.js';

const RegisterForm = ({ onSwitch }) => {
  const { register } = useAuth();
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = validateUserForm(form);
    if (form.password !== form.confirm) {
      errs.confirm = 'Les mots de passe ne correspondent pas';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setServerError('');
    try {
      await register(form);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-memphis p-8 w-full max-w-md">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-8 bg-memphis-blue border border-black" />
        <h1 className="text-3xl font-black font-heading">Inscription</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Input
            id="reg-prenom"
            name="prenom"
            label="Prénom"
            value={form.prenom}
            onChange={handleChange}
            error={errors.prenom}
            autoComplete="given-name"
          />
          <Input
            id="reg-nom"
            name="nom"
            label="Nom"
            value={form.nom}
            onChange={handleChange}
            error={errors.nom}
            autoComplete="family-name"
          />
        </div>

        <Input
          id="reg-email"
          name="email"
          type="email"
          label="Email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <Input
          id="reg-password"
          name="password"
          type="password"
          label="Mot de passe (8 caractères min.)"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />
        <Input
          id="reg-confirm"
          name="confirm"
          type="password"
          label="Confirmer le mot de passe"
          value={form.confirm}
          onChange={handleChange}
          error={errors.confirm}
          autoComplete="new-password"
        />

        {serverError && (
          <p className="text-red-600 text-sm font-medium border-2 border-red-500 p-3 bg-red-50">
            {serverError}
          </p>
        )}

        <Button type="submit" variant="blue" disabled={loading} className="w-full mt-2">
          {loading ? 'Création…' : 'Créer mon compte'}
        </Button>
      </form>

      <p className="mt-5 text-sm text-center">
        Déjà un compte ?{' '}
        <button
          type="button"
          className="font-bold underline decoration-2 decoration-memphis-blue hover:text-memphis-blue transition-colors"
          onClick={onSwitch}
        >
          Se connecter
        </button>
      </p>
    </div>
  );
};

export default RegisterForm;
