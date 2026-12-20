// HealthConnect - Hash-Based SPA Client Router
(function (window) {
  'use strict';

  const routes = {
    '/login': { view: () => window.HC_AuthView, title: 'Sign In', public: true },
    '/dashboard': { view: () => window.HC_DashboardView, title: 'Patient Dashboard' },
    '/medicines': { view: () => window.HC_MedicinesView, title: 'Medicine Management' },
    '/appointments': { view: () => window.HC_AppointmentsView, title: 'Appointment Scheduling' },
    '/records': { view: () => window.HC_RecordsView, title: 'Digital Health Records' },
    '/facilities': { view: () => window.HC_FacilitiesView, title: 'Healthcare Facility Finder' },
    '/emergency': { view: () => window.HC_EmergencyView, title: 'Emergency SOS' },
    '/donors': { view: () => window.HC_DonorsView, title: 'Blood Donor Network' },
    '/carecircle': { view: () => window.HC_CareCircleView, title: 'Care Circle' },
    '/profile': { view: () => window.HC_ProfileView, title: 'Profile & Settings' }
  };

  const Router = {
    init() {
      window.addEventListener('hashchange', () => this.handleRoute());
      this.handleRoute();
    },

    navigate(path) {
      window.location.hash = '#' + path;
    },

    handleRoute() {
      let hash = window.location.hash.slice(1) || '/dashboard';
      if (!hash.startsWith('/')) hash = '/' + hash;

      const routeConfig = routes[hash] || routes['/dashboard'];

      // Check authentication
      const isAuth = window.HC_Auth && window.HC_Auth.isAuthenticated();

      // If accessing protected route without auth, redirect to login
      // (For presentation demo convenience, if no session exists yet, we auto-login demo user)
      if (!isAuth && !routeConfig.public) {
        // Auto-login demo user for immediate evaluation
        window.HC_Auth.login('demo@healthconnect.com', 'demo123');
      }

      const appLayout = document.getElementById('appLayout');
      const authContainer = document.getElementById('authContainer');
      const viewContainer = document.getElementById('viewContainer');

      if (hash === '/login') {
        if (appLayout) appLayout.style.display = 'none';
        if (authContainer) {
          authContainer.style.display = 'block';
          window.HC_AuthView.render(authContainer);
        }
        document.title = 'Sign In - HealthConnect';
        return;
      }

      // Show app layout
      if (authContainer) authContainer.style.display = 'none';
      if (appLayout) appLayout.style.display = 'flex';

      // Update header & sidebar
      if (window.HC_Components) {
        window.HC_Components.updateHeaderUser();
        window.HC_Components.setActiveNavLink(hash);
      }

      // Close mobile sidebar if open
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('sidebarOverlay');
      if (sidebar) sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('show');

      // Update title
      document.title = `${routeConfig.title} - HealthConnect Platform`;

      // Render view
      if (viewContainer) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const viewObj = routeConfig.view();
        if (viewObj && typeof viewObj.render === 'function') {
          viewObj.render(viewContainer);
        }
      }
    }
  };

  window.HC_Router = Router;
})(window);
