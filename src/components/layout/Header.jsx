import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import AccountSettings from '../auth/AccountSettings.jsx';

const Header = () => {
  const { user, logout } = useAuth();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <header className="border-b-2 border-black bg-white sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo Neo-Memphis */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 bg-memphis-pink border-2 border-black rotate-12 shrink-0" />
          <span className="text-xl font-black font-heading tracking-tight">TodoMatic</span>
        </div>

        {/* Infos utilisateur + actions */}
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium hidden sm:block truncate max-w-[160px]">
              {user.prenom} {user.nom}
            </span>
            <Button variant="ghost" onClick={() => setShowSettings(true)}>
              Paramètres
            </Button>
            <Button variant="danger" onClick={logout}>
              Déconnexion
            </Button>
          </div>
        )}
      </div>

      <Modal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        title="Paramètres du compte"
      >
        <AccountSettings onClose={() => setShowSettings(false)} />
      </Modal>
    </header>
  );
};

export default Header;
