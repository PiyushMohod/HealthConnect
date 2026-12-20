// HealthConnect - Frontend Backend API Client Adapter
(function (window) {
  'use strict';

  const API_BASE = 'http://localhost:5000/api';
  let isBackendOnline = false;

  const API = {
    isOnline() {
      return isBackendOnline;
    },

    getToken() {
      return sessionStorage.getItem('hc_jwt_token') || localStorage.getItem('hc_jwt_token') || '';
    },

    setToken(token) {
      if (token) {
        sessionStorage.setItem('hc_jwt_token', token);
        localStorage.setItem('hc_jwt_token', token);
      } else {
        sessionStorage.removeItem('hc_jwt_token');
        localStorage.removeItem('hc_jwt_token');
      }
    },

    async checkHealth() {
      try {
        const res = await fetch(`${API_BASE}/health`, { method: 'GET', signal: AbortSignal.timeout(1800) });
        if (res.ok) {
          const data = await res.json();
          isBackendOnline = true;
          this.updateBackendStatusBadge(true);
          return data;
        }
      } catch (e) {
        isBackendOnline = false;
        this.updateBackendStatusBadge(false);
      }
      return null;
    },

    updateBackendStatusBadge(online) {
      let badge = document.getElementById('backendStatusBadge');
      if (!badge) {
        const headerRight = document.querySelector('.header-right');
        if (headerRight) {
          badge = document.createElement('div');
          badge.id = 'backendStatusBadge';
          badge.style.fontSize = '0.78rem';
          badge.style.fontWeight = '600';
          badge.style.padding = '4px 10px';
          badge.style.borderRadius = '999px';
          badge.style.display = 'flex';
          badge.style.alignItems = 'center';
          badge.style.gap = '6px';
          headerRight.prepend(badge);
        }
      }

      if (badge) {
        if (online) {
          badge.style.background = '#d1fae5';
          badge.style.color = '#05b384';
          badge.innerHTML = '<i class="fas fa-server"></i> API Online (Port 5000)';
        } else {
          badge.style.background = '#e0f2fe';
          badge.style.color = '#0284c7';
          badge.innerHTML = '<i class="fas fa-laptop"></i> Offline Storage';
        }
      }
    },

    async request(endpoint, options = {}) {
      const headers = options.headers || {};
      const token = this.getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      if (!(options.body instanceof FormData) && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
      }

      options.headers = headers;

      try {
        const res = await fetch(`${API_BASE}${endpoint}`, options);
        const json = await res.json();
        return json;
      } catch (err) {
        console.warn(`[API] Fetch failed for ${endpoint}:`, err);
        return { success: false, message: 'Network or backend error' };
      }
    },

    // ─── Auth Endpoints ───
    async login(email, password) {
      if (!isBackendOnline) {
        return window.HC_Auth ? window.HC_Auth.login(email, password) : { success: false };
      }
      const res = await this.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      if (res.success && res.token) {
        this.setToken(res.token);
        sessionStorage.setItem('hc_auth_user', JSON.stringify(res.user));
      }
      return res;
    },

    async register(userData) {
      if (!isBackendOnline) {
        return window.HC_Auth ? window.HC_Auth.register(userData) : { success: false };
      }
      const res = await this.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      });
      if (res.success && res.token) {
        this.setToken(res.token);
        sessionStorage.setItem('hc_auth_user', JSON.stringify(res.user));
      }
      return res;
    },

    // ─── Medications ───
    async getMedications(params = {}) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.get('medications') };
      const q = new URLSearchParams(params).toString();
      return this.request(`/medications${q ? '?' + q : ''}`);
    },

    async addMedication(med) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.add('medications', med) };
      return this.request('/medications', { method: 'POST', body: JSON.stringify(med) });
    },

    async updateMedication(id, updates) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.update('medications', id, updates) };
      return this.request(`/medications/${id}`, { method: 'PUT', body: JSON.stringify(updates) });
    },

    async deleteMedication(id) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.delete('medications', id) };
      return this.request(`/medications/${id}`, { method: 'DELETE' });
    },

    // ─── Appointments ───
    async getAppointments(params = {}) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.get('appointments') };
      const q = new URLSearchParams(params).toString();
      return this.request(`/appointments${q ? '?' + q : ''}`);
    },

    async bookAppointment(apt) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.add('appointments', apt) };
      return this.request('/appointments', { method: 'POST', body: JSON.stringify(apt) });
    },

    async updateAppointmentStatus(id, status) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.update('appointments', id, { status }) };
      return this.request(`/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
    },

    async deleteAppointment(id) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.delete('appointments', id) };
      return this.request(`/appointments/${id}`, { method: 'DELETE' });
    },

    // ─── Health Records ───
    async getRecords(params = {}) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.get('records') };
      const q = new URLSearchParams(params).toString();
      return this.request(`/records${q ? '?' + q : ''}`);
    },

    async addRecord(record) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.add('records', record) };
      return this.request('/records', { method: 'POST', body: JSON.stringify(record) });
    },

    async deleteRecord(id) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.delete('records', id) };
      return this.request(`/records/${id}`, { method: 'DELETE' });
    },

    // ─── Emergency SOS ───
    async triggerSOS(coords) {
      if (!isBackendOnline) return { success: true };
      return this.request('/emergency/sos', { method: 'POST', body: JSON.stringify(coords) });
    },

    // ─── Blood Donors ───
    async getDonors(params = {}) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.get('bloodDonors') };
      const q = new URLSearchParams(params).toString();
      return this.request(`/donors${q ? '?' + q : ''}`);
    },

    async registerDonor(donor) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.add('bloodDonors', donor) };
      return this.request('/donors', { method: 'POST', body: JSON.stringify(donor) });
    },

    async broadcastBloodRequest(req) {
      if (!isBackendOnline) return { success: true };
      return this.request('/donors/urgent-request', { method: 'POST', body: JSON.stringify(req) });
    },

    // ─── Care Circle ───
    async getCareCircle() {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.get('careCircle') };
      return this.request('/carecircle');
    },

    async inviteCareMember(member) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.add('careCircle', member) };
      return this.request('/carecircle/invite', { method: 'POST', body: JSON.stringify(member) });
    },

    async removeCareMember(id) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.delete('careCircle', id) };
      return this.request(`/carecircle/${id}`, { method: 'DELETE' });
    },

    async getCareNotes() {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.get('careNotes') };
      return this.request('/carecircle/notes');
    },

    async postCareNote(note) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.add('careNotes', note) };
      return this.request('/carecircle/notes', { method: 'POST', body: JSON.stringify(note) });
    },

    // ─── Profile & Data Portability ───
    async getProfile() {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.getCurrentUser() };
      return this.request('/profile');
    },

    async updateProfile(updates) {
      if (!isBackendOnline) return { success: true, data: window.HC_Storage.updateUserProfile(updates) };
      return this.request('/profile', { method: 'PUT', body: JSON.stringify(updates) });
    },

    async resetDatabase() {
      if (!isBackendOnline) {
        window.HC_Storage.resetToDefaults();
        return { success: true };
      }
      return this.request('/profile/reset', { method: 'POST' });
    }
  };

  window.HC_API = API;

  // Poll backend health check on startup and periodically (local dev only)
  document.addEventListener('DOMContentLoaded', () => {
    const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (isLocalHost) {
      API.checkHealth();
      setInterval(() => API.checkHealth(), 15000);
    } else {
      API.updateBackendStatusBadge(false);
    }
  });
})(window);
