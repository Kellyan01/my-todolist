import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';
import { validateUserForm } from '../../utils/validators.js';

const AccountSettings = ({ onClose }) => {
  const { user, updateAccount, deleteAccount } = useAuth();
  const [form, setForm] = useState({
    nom: user.nom,
    prenom: user.prenom,
    email: user.email,
    password: '',
    confirm: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const toValidate = { ...form };
    if (!form.password) delete toValidate.password;
    const errs = validateUserForm(toValidate);
    if (form.password && form.password !== form.confirm) {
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
    setSuccessMsg('');
    try {
      await updateAccount({ ...form, password: form.password || undefined });
      setSuccessMsg('Compte mis à jour avec succès.');
      setForm((prev) => ({ ...prev, password: '', confirm: '' }));
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    deleteAccount();
    onClose();
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Input id="set-prenom" name="prenom" label="Prénom" value={form.prenom} onChange={handleChange} error={errors.prenom} />
          <Input id="set-nom" name="nom" label="Nom" value={form.nom} onChange={handleChange} error={errors.nom} />
        </div>
        <Input id="set-email" name="email" type="email" label="Email" value={form.email} onChange={handleChange} error={errors.email} />
        <Input
          id="set-password"
          name="password"
          type="password"
          label="Nouveau mot de passe (laisser vide = inchangé)"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />
        {form.password && (
          <Input
            id="set-confirm"
            name="confirm"
            type="password"
            label="Confirmer le nouveau mot de passe"
            value={form.confirm}
            onChange={handleChange}
            error={errors.confirm}
            autoComplete="new-password"
          />
        )}

        {serverError && (
          <p className="text-red-600 text-sm font-medium border-2 border-red-500 p-3 bg-red-50">{serverError}</p>
        )}
        {successMsg && (
          <p className="text-green-700 text-sm font-medium border-2 border-green-500 p-3 bg-green-50">{successMsg}</p>
        )}

        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? 'Sauvegarde…' : 'Sauvegarder les modifications'}
        </Button>
      </form>

      {/* Zone dangereuse */}
      <div className="border-t-2 border-black pt-5">
        <h3 className="font-bold font-heading mb-3 text-red-600">Zone dangereuse</h3>
        {!confirmDelete ? (
          <Button variant="danger" onClick={() => setConfirmDelete(true)}>
            Supprimer mon compte
          </Button>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium border-2 border-red-500 p-3 bg-red-50 text-red-700">
              Cette action est irréversible. Toutes vos tâches seront définitivement supprimées.
            </p>
            <div className="flex gap-2">
              <Button variant="danger" onClick={handleDelete}>Confirmer la suppression</Button>
              <Button variant="ghost" onClick={() => setConfirmDelete(false)}>Annuler</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountSettings;
