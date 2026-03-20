import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';
import { validateEmail, validateRequired } from '../../utils/validators.js';

const LoginForm = ({ onSwitch }) => {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!validateEmail(form.email)) errs.email = 'Email invalide';
    if (!validateRequired(form.password)) errs.password = 'Mot de passe requis';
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
      await login(form);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-memphis p-8 w-full max-w-md">
      {/* Accent décoratif */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-8 bg-memphis-pink border border-black" />
        <h1 className="text-3xl font-black font-heading">Connexion</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <Input
          id="login-email"
          name="email"
          type="email"
          label="Email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <Input
          id="login-password"
          name="password"
          type="password"
          label="Mot de passe"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="current-password"
        />

        {serverError && (
          <p className="text-red-600 text-sm font-medium border-2 border-red-500 p-3 bg-red-50">
            {serverError}
          </p>
        )}

        <Button type="submit" variant="primary" disabled={loading} className="w-full mt-2">
          {loading ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>

      <p className="mt-5 text-sm text-center">
        Pas encore de compte ?{' '}
        <button
          type="button"
          className="font-bold underline decoration-2 decoration-memphis-pink hover:text-memphis-pink transition-colors"
          onClick={onSwitch}
        >
          S&apos;inscrire
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
