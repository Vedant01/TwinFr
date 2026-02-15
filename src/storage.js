/**
 * TwinFr Storage Module
 * Handles encrypted localStorage for progress persistence
 */

const STORAGE_KEY = 'twinfr_session';

// Simple obfuscation (not encryption) for localStorage
// In production, sensitive data should be server-side
function encode(data) {
    try {
        return btoa(encodeURIComponent(JSON.stringify(data)));
    } catch (e) {
        console.error('Storage encode error:', e);
        return null;
    }
}

function decode(str) {
    try {
        return JSON.parse(decodeURIComponent(atob(str)));
    } catch (e) {
        console.error('Storage decode error:', e);
        return null;
    }
}

/**
 * Save session data
 */
export function saveSession(data) {
    const session = {
        ...data,
        timestamp: Date.now(),
        version: '1.0'
    };

    const encoded = encode(session);
    if (encoded) {
        localStorage.setItem(STORAGE_KEY, encoded);
    }
}

/**
 * Load session data
 */
export function loadSession() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const session = decode(stored);
    if (!session) return null;

    // Check if session is older than 7 days
    const sevenDays = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - session.timestamp > sevenDays) {
        clearSession();
        return null;
    }

    return session;
}

/**
 * Clear session
 */
export function clearSession() {
    localStorage.removeItem(STORAGE_KEY);
}

/**
 * Check if session exists
 */
export function hasSession() {
    return !!localStorage.getItem(STORAGE_KEY);
}

/**
 * Update specific fields in session
 */
export function updateSession(updates) {
    const current = loadSession() || {};
    saveSession({ ...current, ...updates });
}
