// HealthConnect - Application Bootstrap
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    console.log('HealthConnect initializing...');

    // Mobile sidebar toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (menuToggle && sidebar && overlay) {
      menuToggle.onclick = () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('show');
      };

      overlay.onclick = () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('show');
      };
    }

    // Escape key closes modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && window.HC_Components) {
        window.HC_Components.closeModal();
      }
    });

    // Start Router
    if (window.HC_Router) {
      window.HC_Router.init();
    }

    // Medicine Reminder Background Poller (simulates real-time notification)
    setInterval(() => {
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMins = String(now.getMinutes()).padStart(2, '0');
      const currentTimeStr = `${currentHours}:${currentMins}`;

      const activeMeds = (window.HC_Storage ? window.HC_Storage.get('medications') : [])
        .filter(m => m.status === 'active');

      const match = activeMeds.find(m => m.time === currentTimeStr);
      if (match) {
        window.HC_Components.playAlert();
        window.HC_Components.showToast(`⏰ Time to take: ${match.name} (${match.dosage})!`, 'info', 6000);
      }
    }, 60000);

    console.log('HealthConnect ready. All 10 features initialized.');
  });
})(window);
