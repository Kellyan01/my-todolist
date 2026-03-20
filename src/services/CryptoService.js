/**
 * CryptoService
 * Gestion du hachage des mots de passe via l'API SubtleCrypto (Web Crypto).
 * Utilise PBKDF2 + SHA-256 avec 100 000 itérations (résistant au brute-force).
 */
const CryptoService = {
  /**
   * Génère un sel aléatoire cryptographiquement sûr.
   * @returns {string} sel encodé en Base64
   */
  generateSalt() {
    const array = new Uint8Array(16);
    window.crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array));
  },

  /**
   * Hache un mot de passe avec PBKDF2 + SHA-256.
   * @param {string} password
   * @param {string} salt - sel Base64
   * @returns {Promise<string>} hash encodé en Base64
   */
  async hashPassword(password, salt) {
    const encoder = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      'PBKDF2',
      false,
      ['deriveBits'],
    );
    const bits = await window.crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: encoder.encode(salt),
        iterations: 100_000,
        hash: 'SHA-256',
      },
      keyMaterial,
      256,
    );
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  },

  /**
   * Génère un identifiant unique (UUID v4).
   * @returns {string}
   */
  generateId() {
    return crypto.randomUUID();
  },
};

export default CryptoService;
