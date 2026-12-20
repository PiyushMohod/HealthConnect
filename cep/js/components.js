// HealthConnect - Reusable UI Components & Helpers
(function (window) {
  'use strict';

  const Components = {
    // ─── Toasts ───
    showToast(message, type = 'info', duration = 3500) {
      let container = document.getElementById('toastContainer');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
      }

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;

      let icon = 'fa-circle-info';
      if (type === 'success') icon = 'fa-circle-check';
      if (type === 'error') icon = 'fa-circle-exclamation';

      toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
      `;

      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(60px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, duration);
    },

    // ─── Modals ───
    openModal({ title, bodyHtml, confirmText = 'Save', cancelText = 'Cancel', onConfirm, onCancel, size = 'normal' }) {
      this.closeModal(); // remove existing

      const backdrop = document.createElement('div');
      backdrop.id = 'activeModalBackdrop';
      backdrop.className = 'modal-backdrop';

      const maxW = size === 'large' ? '760px' : '520px';

      backdrop.innerHTML = `
        <div class="modal-container" style="max-width: ${maxW};" onclick="event.stopPropagation()">
          <div class="modal-header">
            <h3>${title}</h3>
            <button class="modal-close" id="modalCloseBtn" aria-label="Close modal">&times;</button>
          </div>
          <div class="modal-body">
            ${bodyHtml}
          </div>
          <div class="modal-actions">
            ${cancelText ? `<button class="btn btn-outline" id="modalCancelBtn">${cancelText}</button>` : ''}
            ${confirmText ? `<button class="btn btn-primary" id="modalConfirmBtn">${confirmText}</button>` : ''}
          </div>
        </div>
      `;

      document.body.appendChild(backdrop);

      // Close handlers
      const close = () => this.closeModal();
      backdrop.onclick = close;
      document.getElementById('modalCloseBtn').onclick = () => {
        if (onCancel) onCancel();
        close();
      };
      if (cancelText) {
        document.getElementById('modalCancelBtn').onclick = () => {
          if (onCancel) onCancel();
          close();
        };
      }
      if (confirmText) {
        document.getElementById('modalConfirmBtn').onclick = () => {
          if (onConfirm) {
            const shouldClose = onConfirm();
            if (shouldClose !== false) close();
          } else {
            close();
          }
        };
      }
    },

    closeModal() {
      const existing = document.getElementById('activeModalBackdrop');
      if (existing) existing.remove();
    },

    confirm({ title = 'Confirm Action', message, confirmText = 'Confirm', onConfirm }) {
      this.openModal({
        title,
        bodyHtml: `<p style="font-size:0.95rem;color:var(--text-secondary);">${message}</p>`,
        confirmText,
        cancelText: 'Cancel',
        onConfirm: () => {
          if (onConfirm) onConfirm();
          return true;
        }
      });
    },

    // ─── Sound Feedback (Web Audio API) ───
    playTone(frequency = 440, duration = 0.2, type = 'sine') {
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
      } catch (e) {
        // Audio might be blocked until user gesture, ignore silently
      }
    },

    playAlert() {
      this.playTone(880, 0.15, 'triangle');
      setTimeout(() => this.playTone(1100, 0.25, 'triangle'), 180);
    },

    // ─── Header & Nav State ───
    updateHeaderUser() {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();
      const nameEl = document.getElementById('headerUserName');
      const avatarEl = document.getElementById('headerAvatar');

      if (user) {
        if (nameEl) nameEl.textContent = user.name || 'User';
        if (avatarEl) avatarEl.textContent = user.avatar || user.name.substring(0, 2).toUpperCase();
      }
    },

    setActiveNavLink(route) {
      document.querySelectorAll('.sidebar-link').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href.replace('#', '') === route) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };

  window.HC_Components = Components;
})(window);
