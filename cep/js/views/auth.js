// HealthConnect - Authentication View (Login & Register)
(function (window) {
  'use strict';

  let isRegisterMode = false;

  const AuthView = {
    render(container) {
      container.innerHTML = `
        <div class="auth-page">
          <div class="auth-card">
            <div class="auth-logo">
              <div class="icon"><i class="fas fa-heartbeat"></i></div>
              <div class="name">HealthConnect</div>
            </div>
            <p class="auth-subtitle">Integrated Health & Social Welfare Platform</p>

            ${
              isRegisterMode
                ? this.renderRegisterForm()
                : this.renderLoginForm()
            }

            <div class="auth-toggle">
              ${
                isRegisterMode
                  ? `Already have an account? <a id="toggleAuthMode">Sign In</a>`
                  : `Don't have an account? <a id="toggleAuthMode">Create Free Account</a>`
              }
            </div>
          </div>
        </div>
      `;

      this.bindEvents(container);
    },

    renderLoginForm() {
      return `
        <form id="loginForm">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-input" id="authEmail" required value="demo@healthconnect.com" placeholder="name@email.com" />
          </div>
          <div class="form-group">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <label class="form-label" style="margin-bottom:0;">Password</label>
              <span style="font-size:0.78rem;color:var(--primary);cursor:pointer;" id="quickFillBtn">Demo Fill</span>
            </div>
            <input type="password" class="form-input" id="authPassword" required value="demo123" placeholder="••••••••" />
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:12px;">
            <i class="fas fa-right-to-bracket"></i> Sign In to Dashboard
          </button>
        </form>

        <div class="auth-demo">
          <strong>Demo Account:</strong> <code>demo@healthconnect.com</code> / <code>demo123</code>
        </div>
      `;
    },

    renderRegisterForm() {
      return `
        <form id="registerForm">
          <div class="form-group">
            <label class="form-label">Full Name *</label>
            <input type="text" class="form-input" id="regName" required placeholder="e.g. Priya Sharma" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Email Address *</label>
              <input type="email" class="form-input" id="regEmail" required placeholder="priya@email.com" />
            </div>
            <div class="form-group">
              <label class="form-label">Password *</label>
              <input type="password" class="form-input" id="regPassword" required placeholder="••••••••" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" class="form-input" id="regPhone" required placeholder="+91 98000 00000" />
            </div>
            <div class="form-group">
              <label class="form-label">Blood Group *</label>
              <select class="form-select" id="regBlood">
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Age</label>
              <input type="number" class="form-input" id="regAge" min="1" max="120" value="26" />
            </div>
            <div class="form-group">
              <label class="form-label">Gender</label>
              <select class="form-select" id="regGender">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:10px;">
            <i class="fas fa-user-plus"></i> Complete Registration
          </button>
        </form>
      `;
    },

    bindEvents(container) {
      // Toggle between Login & Register
      const toggleBtn = container.querySelector('#toggleAuthMode');
      if (toggleBtn) {
        toggleBtn.onclick = () => {
          isRegisterMode = !isRegisterMode;
          this.render(container);
        };
      }

      // Quick fill button
      const quickFill = container.querySelector('#quickFillBtn');
      if (quickFill) {
        quickFill.onclick = () => {
          document.getElementById('authEmail').value = 'demo@healthconnect.com';
          document.getElementById('authPassword').value = 'demo123';
        };
      }

      // Login form submit
      const loginForm = container.querySelector('#loginForm');
      if (loginForm) {
        loginForm.onsubmit = (e) => {
          e.preventDefault();
          const email = document.getElementById('authEmail').value;
          const password = document.getElementById('authPassword').value;

          const res = window.HC_Auth.login(email, password);
          if (res.success) {
            window.HC_Components.showToast(`Welcome back, ${res.user.name}!`, 'success');
            window.HC_Router.navigate('/dashboard');
          } else {
            window.HC_Components.showToast(res.message, 'error');
          }
        };
      }

      // Register form submit
      const regForm = container.querySelector('#registerForm');
      if (regForm) {
        regForm.onsubmit = (e) => {
          e.preventDefault();
          const name = document.getElementById('regName').value;
          const email = document.getElementById('regEmail').value;
          const password = document.getElementById('regPassword').value;
          const phone = document.getElementById('regPhone').value;
          const bloodGroup = document.getElementById('regBlood').value;
          const age = document.getElementById('regAge').value;
          const gender = document.getElementById('regGender').value;

          const res = window.HC_Auth.register({ name, email, password, phone, bloodGroup, age, gender });
          if (res.success) {
            window.HC_Components.showToast(`Account created! Welcome, ${res.user.name}.`, 'success');
            window.HC_Router.navigate('/dashboard');
          } else {
            window.HC_Components.showToast(res.message, 'error');
          }
        };
      }
    }
  };

  window.HC_AuthView = AuthView;
})(window);
