function createSiteStorage() {
  function get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The current session still works when persistent storage is unavailable.
    }
  }

  return { get, set };
}