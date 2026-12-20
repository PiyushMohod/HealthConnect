// HealthConnect - Authentication Service
(function (window) {
  'use strict';

  const AUTH_KEY = 'hc_auth_user';

  const Auth = {
    isAuthenticated() {
      return !!sessionStorage.getItem(AUTH_KEY);
    },

    getUser() {
      try {
        const u = sessionStorage.getItem(AUTH_KEY);
        return u ? JSON.parse(u) : null;
      } catch (e) {
        return null;
      }
    },

    login(email, password) {
      const users = window.HC_Storage.get('users');
      const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());

      if (!user) {
        return { success: false, message: 'No account found with this email address.' };
      }

      if (user.password !== password) {
        return { success: false, message: 'Invalid password. Please check your credentials.' };
      }

      // Store in session
      sessionStorage.setItem(AUTH_KEY, JSON.stringify(user));
      return { success: true, user };
    },

    register(userData) {
      const users = window.HC_Storage.get('users');
      const exists = users.find(u => u.email.toLowerCase() === userData.email.trim().toLowerCase());

      if (exists) {
        return { success: false, message: 'An account with this email already exists.' };
      }

      const initials = userData.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);

      const newUser = {
        id: 'usr_' + Date.now(),
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
        password: userData.password,
        phone: userData.phone || '+91 98000 00000',
        age: userData.age ? parseInt(userData.age, 10) : 25,
        gender: userData.gender || 'Not specified',
        bloodGroup: userData.bloodGroup || 'O+',
        address: userData.address || '',
        emergencyContactName: userData.emergencyContactName || '',
        emergencyContactPhone: userData.emergencyContactPhone || '',
        allergies: userData.allergies || 'None',
        chronicConditions: userData.chronicConditions || 'None',
        avatar: initials || 'HC'
      };

      window.HC_Storage.add('users', newUser);
      sessionStorage.setItem(AUTH_KEY, JSON.stringify(newUser));

      return { success: true, user: newUser };
    },

    logout() {
      sessionStorage.removeItem(AUTH_KEY);
      if (window.HC_Router) {
        window.HC_Router.navigate('/login');
      } else {
        window.location.hash = '#/login';
      }
    }
  };

  window.HC_Auth = Auth;
})(window);
