import StorageService from './StorageService.js';
import CryptoService from './CryptoService.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { sanitizeShortText, sanitizeEmail } from '../utils/sanitizers.js';

/**
 * UserService — CRUD des comptes utilisateurs.
 * Les mots de passe ne sont jamais stockés en clair (PBKDF2 + sel).
 */
const UserService = {
  _getUsers() {
    return StorageService.get(STORAGE_KEYS.USERS) || [];
  },

  _saveUsers(users) {
    StorageService.set(STORAGE_KEYS.USERS, users);
  },

  _toSafeUser(user) {
    const { passwordHash: _h, salt: _s, ...safeUser } = user;
    return safeUser;
  },

  findByEmail(email) {
    return this._getUsers().find((u) => u.email === sanitizeEmail(email)) || null;
  },

  async register({ nom, prenom, email, password }) {
    const cleanEmail = sanitizeEmail(email);
    if (this.findByEmail(cleanEmail)) {
      throw new Error('Un compte existe déjà avec cet email.');
    }
    const salt = CryptoService.generateSalt();
    const passwordHash = await CryptoService.hashPassword(password, salt);
    const user = {
      id: CryptoService.generateId(),
      nom: sanitizeShortText(nom),
      prenom: sanitizeShortText(prenom),
      email: cleanEmail,
      passwordHash,
      salt,
      createdAt: new Date().toISOString(),
    };
    const users = this._getUsers();
    users.push(user);
    this._saveUsers(users);
    return this._toSafeUser(user);
  },

  async login({ email, password }) {
    const user = this.findByEmail(email);
    if (!user) throw new Error('Email ou mot de passe incorrect.');
    const hash = await CryptoService.hashPassword(password, user.salt);
    if (hash !== user.passwordHash) throw new Error('Email ou mot de passe incorrect.');
    return this._toSafeUser(user);
  },

  async update(userId, { nom, prenom, email, password }) {
    const users = this._getUsers();
    const index = users.findIndex((u) => u.id === userId);
    if (index === -1) throw new Error('Utilisateur introuvable.');

    const cleanEmail = sanitizeEmail(email);
    const conflict = users.find((u) => u.email === cleanEmail && u.id !== userId);
    if (conflict) throw new Error('Cet email est déjà utilisé par un autre compte.');

    const updated = {
      ...users[index],
      nom: sanitizeShortText(nom),
      prenom: sanitizeShortText(prenom),
      email: cleanEmail,
    };

    if (password) {
      const salt = CryptoService.generateSalt();
      updated.salt = salt;
      updated.passwordHash = await CryptoService.hashPassword(password, salt);
    }

    users[index] = updated;
    this._saveUsers(users);
    return this._toSafeUser(updated);
  },

  delete(userId) {
    const users = this._getUsers().filter((u) => u.id !== userId);
    this._saveUsers(users);
    StorageService.remove(STORAGE_KEYS.TASKS_PREFIX + userId);
    StorageService.remove(STORAGE_KEYS.CATEGORIES_PREFIX + userId);
  },

  getSession() {
    return StorageService.get(STORAGE_KEYS.SESSION);
  },

  saveSession(user) {
    StorageService.set(STORAGE_KEYS.SESSION, user);
  },

  clearSession() {
    StorageService.remove(STORAGE_KEYS.SESSION);
  },
};

export default UserService;
