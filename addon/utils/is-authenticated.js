/** Read the stored bearer token before Ember Simple Auth has restored the session. */
export function getStoredToken() {
    try {
        const session = JSON.parse(window.localStorage.getItem('ember_simple_auth-session'));
        const token = session?.authenticated?.token;
        return typeof token === 'string' && token.trim().length > 0 ? token : null;
    } catch {
        // Storage can be unavailable or contain an incomplete session.
        return null;
    }
}

export default function isAuthenticated() {
    return getStoredToken() !== null;
}
