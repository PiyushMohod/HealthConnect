// HealthConnect - Data Storage Layer using LocalStorage
(function (window) {
  'use strict';

  const STORAGE_PREFIX = 'hc_';

  const Storage = {
    init() {
      if (!localStorage.getItem(STORAGE_PREFIX + 'initialized')) {
        this.resetToDefaults();
      }
    },

    resetToDefaults() {
      const seed = window.HC_SEED_DATA || {};
      for (const key in seed) {
        if (Object.prototype.hasOwnProperty.call(seed, key)) {
          localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(seed[key]));
        }
      }
      localStorage.setItem(STORAGE_PREFIX + 'initialized', 'true');
      console.log('HealthConnect data reset to default seed data.');
    },

    get(collection) {
      try {
        const data = localStorage.getItem(STORAGE_PREFIX + collection);
        return data ? JSON.parse(data) : [];
      } catch (e) {
        console.error('Error reading collection ' + collection, e);
        return [];
      }
    },

    set(collection, items) {
      try {
        localStorage.setItem(STORAGE_PREFIX + collection, JSON.stringify(items));
        return true;
      } catch (e) {
        console.error('Error writing collection ' + collection, e);
        return false;
      }
    },

    add(collection, item) {
      const items = this.get(collection);
      if (!item.id) {
        item.id = collection.substring(0, 3) + '_' + Date.now();
      }
      items.unshift(item);
      this.set(collection, items);
      return item;
    },

    update(collection, id, updates) {
      const items = this.get(collection);
      const index = items.findIndex(it => it.id === id);
      if (index !== -1) {
        items[index] = { ...items[index], ...updates };
        this.set(collection, items);
        return items[index];
      }
      return null;
    },

    delete(collection, id) {
      const items = this.get(collection);
      const filtered = items.filter(it => it.id !== id);
      this.set(collection, filtered);
      return filtered.length < items.length;
    },

    findById(collection, id) {
      const items = this.get(collection);
      return items.find(it => it.id === id) || null;
    },

    // User Profile specific helper
    getCurrentUser() {
      const sessionUser = sessionStorage.getItem('hc_auth_user');
      if (sessionUser) {
        try {
          return JSON.parse(sessionUser);
        } catch (e) {
          // fallback
        }
      }
      const users = this.get('users');
      return users && users.length > 0 ? users[0] : null;
    },

    updateUserProfile(updates) {
      const currentUser = this.getCurrentUser();
      if (!currentUser) return null;
      const updated = this.update('users', currentUser.id, updates);
      if (updated) {
        sessionStorage.setItem('hc_auth_user', JSON.stringify(updated));
      }
      return updated;
    },

    exportData() {
      const data = {};
      const keys = ['users', 'medications', 'appointments', 'records', 'facilities', 'bloodDonors', 'careCircle', 'careNotes'];
      keys.forEach(k => {
        data[k] = this.get(k);
      });
      return JSON.stringify(data, null, 2);
    },

    importData(jsonString) {
      try {
        const parsed = JSON.parse(jsonString);
        for (const key in parsed) {
          if (Object.prototype.hasOwnProperty.call(parsed, key)) {
            this.set(key, parsed[key]);
          }
        }
        return true;
      } catch (e) {
        console.error('Import error', e);
        return false;
      }
    }
  };

  Storage.init();
  window.HC_Storage = Storage;
})(window);
