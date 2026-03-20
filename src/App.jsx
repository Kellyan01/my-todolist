import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { TaskProvider } from './context/TaskContext.jsx';
import Header from './components/layout/Header.jsx';
import LoginForm from './components/auth/LoginForm.jsx';
import RegisterForm from './components/auth/RegisterForm.jsx';
import TaskList from './components/tasks/TaskList.jsx';
import CategoryFilter from './components/tasks/CategoryFilter.jsx';

/* ── Page d'authentification ─────────────────────────────────────── */
const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen memphis-bg flex items-center justify-center p-4 relative overflow-hidden">
      {/* Formes géométriques décoratives Neo-Memphis */}
      <div className="fixed top-8 left-8 w-14 h-14 bg-memphis-yellow border-2 border-black rotate-45 opacity-70 pointer-events-none" />
      <div className="fixed top-24 right-12 w-10 h-10 bg-memphis-blue border-2 border-black rounded-full opacity-50 pointer-events-none" />
      <div className="fixed bottom-12 left-16 w-8 h-8 bg-memphis-green border-2 border-black opacity-60 pointer-events-none" />
      <div className="fixed bottom-8 right-8 w-16 h-16 bg-memphis-pink border-2 border-black rotate-12 opacity-50 pointer-events-none" />
      <div className="fixed top-1/2 left-4 w-6 h-20 bg-memphis-orange border-2 border-black opacity-40 pointer-events-none" />

      {isLogin
        ? <LoginForm onSwitch={() => setIsLogin(false)} />
        : <RegisterForm onSwitch={() => setIsLogin(true)} />}
    </div>
  );
};

/* ── Tableau de bord (utilisateur connecté) ──────────────────────── */
const Dashboard = () => (
  <TaskProvider>
    <div className="min-h-screen bg-memphis-cream">
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">
        {/* Sidebar catégories */}
        <aside className="hidden md:block w-52 shrink-0">
          <div className="card-memphis p-4 sticky top-24">
            <CategoryFilter />
          </div>
        </aside>

        {/* Contenu principal */}
        <main className="flex-1 min-w-0">
          <TaskList />
        </main>
      </div>
    </div>
  </TaskProvider>
);

/* ── Routeur applicatif (auth vs dashboard) ──────────────────────── */
const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-memphis-cream">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-memphis-pink border-2 border-black animate-spin" />
          <p className="font-heading font-bold text-lg">Chargement…</p>
        </div>
      </div>
    );
  }

  return user ? <Dashboard /> : <AuthPage />;
};

/* ── Racine ──────────────────────────────────────────────────────── */
const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
