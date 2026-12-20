// HealthConnect - Profile & Settings View
(function (window) {
  'use strict';

  const ProfileView = {
    render(container) {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-user-gear" style="color:var(--primary);"></i> Profile & Health Settings</h1>
              <p class="view-subtitle">Manage personal vitals, emergency paramedic details, and system data preferences.</p>
            </div>
            <div>
              <button class="btn btn-outline btn-sm" id="logoutBtn" style="color:var(--danger);border-color:var(--danger);">
                <i class="fas fa-right-from-bracket"></i> Sign Out
              </button>
            </div>
          </div>
        </div>

        <!-- Profile Hero Banner -->
        <div class="profile-header">
          <div class="profile-avatar">
            ${user ? (user.avatar || 'RS') : 'HC'}
          </div>
          <div>
            <div class="profile-name">${user ? user.name : 'Rahul Sharma'}</div>
            <div class="profile-email"><i class="fas fa-envelope"></i> ${user ? user.email : 'demo@healthconnect.com'} &bull; <i class="fas fa-phone"></i> ${user ? user.phone : '+91 98765 43210'}</div>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <span class="badge" style="background:rgba(255,255,255,0.25);color:#fff;">
                <i class="fas fa-droplet"></i> Blood Group: ${user ? user.bloodGroup : 'O+'}
              </span>
              <span class="badge" style="background:rgba(255,255,255,0.25);color:#fff;">
                <i class="fas fa-venus-mars"></i> ${user ? user.gender : 'Male'}, ${user ? user.age : 28} yrs
              </span>
              <span class="badge" style="background:rgba(255,255,255,0.25);color:#fff;">
                <i class="fas fa-shield-halved"></i> Verified Citizen
              </span>
            </div>
          </div>
        </div>

        <!-- Two Column Settings Form -->
        <div class="grid-2" style="margin-bottom:28px;">
          <!-- Personal Demographics -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-id-card" style="color:var(--primary);margin-right:8px;"></i> Personal Demographics</span>
              <button class="btn btn-primary btn-sm" id="savePersonalBtn">
                <i class="fas fa-check"></i> Save Details
              </button>
            </div>
            <div class="card-body">
              <form id="personalForm">
                <div class="form-group">
                  <label class="form-label">Full Name *</label>
                  <input type="text" class="form-input" id="pName" required value="${user ? user.name : ''}" />
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Email Address *</label>
                    <input type="email" class="form-input" id="pEmail" required value="${user ? user.email : ''}" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Phone Number *</label>
                    <input type="tel" class="form-input" id="pPhone" required value="${user ? user.phone : ''}" />
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Age</label>
                    <input type="number" class="form-input" id="pAge" min="1" max="120" value="${user ? user.age : 28}" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Gender</label>
                    <select class="form-select" id="pGender">
                      <option value="Male" ${user && user.gender === 'Male' ? 'selected' : ''}>Male</option>
                      <option value="Female" ${user && user.gender === 'Female' ? 'selected' : ''}>Female</option>
                      <option value="Other" ${user && user.gender === 'Other' ? 'selected' : ''}>Other</option>
                    </select>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Blood Group *</label>
                  <select class="form-select" id="pBloodGroup">
                    <option value="O+" ${user && user.bloodGroup === 'O+' ? 'selected' : ''}>O+</option>
                    <option value="O-" ${user && user.bloodGroup === 'O-' ? 'selected' : ''}>O-</option>
                    <option value="A+" ${user && user.bloodGroup === 'A+' ? 'selected' : ''}>A+</option>
                    <option value="A-" ${user && user.bloodGroup === 'A-' ? 'selected' : ''}>A-</option>
                    <option value="B+" ${user && user.bloodGroup === 'B+' ? 'selected' : ''}>B+</option>
                    <option value="B-" ${user && user.bloodGroup === 'B-' ? 'selected' : ''}>B-</option>
                    <option value="AB+" ${user && user.bloodGroup === 'AB+' ? 'selected' : ''}>AB+</option>
                    <option value="AB-" ${user && user.bloodGroup === 'AB-' ? 'selected' : ''}>AB-</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Residential Address</label>
                  <textarea class="form-textarea" id="pAddress" rows="2">${user ? (user.address || '') : ''}</textarea>
                </div>
              </form>
            </div>
          </div>

          <!-- Paramedic & Emergency Information -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-kit-medical" style="color:var(--danger);margin-right:8px;"></i> Emergency & Medical Profile</span>
              <button class="btn btn-primary btn-sm" id="saveMedicalBtn">
                <i class="fas fa-check"></i> Save Info
              </button>
            </div>
            <div class="card-body">
              <form id="medicalForm">
                <div class="form-group">
                  <label class="form-label">Known Allergies (Medications / Food)</label>
                  <input type="text" class="form-input" id="pAllergies" value="${user ? (user.allergies || '') : ''}" placeholder="e.g. Penicillin, Peanuts, Sulfa" />
                  <small style="color:var(--text-muted);font-size:0.75rem;">Shown to ER responders during SOS broadcast.</small>
                </div>

                <div class="form-group">
                  <label class="form-label">Chronic Conditions / Ongoing Treatments</label>
                  <input type="text" class="form-input" id="pConditions" value="${user ? (user.chronicConditions || '') : ''}" placeholder="e.g. Hypertension, Type-2 Diabetes, Asthma" />
                </div>

                <div class="form-group">
                  <label class="form-label">Primary Emergency Contact Name *</label>
                  <input type="text" class="form-input" id="pEmergName" required value="${user ? (user.emergencyContactName || '') : ''}" placeholder="e.g. Pooja Sharma (Sister)" />
                </div>

                <div class="form-group">
                  <label class="form-label">Primary Emergency Contact Phone *</label>
                  <input type="tel" class="form-input" id="pEmergPhone" required value="${user ? (user.emergencyContactPhone || '') : ''}" placeholder="+91 98220 12345" />
                </div>

                <div style="background:#fee2e2;padding:12px;border-radius:var(--radius-sm);font-size:0.82rem;color:#991b1b;margin-top:20px;">
                  <i class="fas fa-triangle-exclamation"></i> In an emergency, first-responders will access these medical flags directly from your lock-screen SOS payload.
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Data Portability & Storage Management -->
        <div class="card">
          <div class="card-header">
            <span><i class="fas fa-database" style="color:var(--purple);margin-right:8px;"></i> Data Privacy & Storage Management</span>
            <span class="badge badge-info">Client-Side Only</span>
          </div>
          <div class="card-body">
            <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:20px;">
              HealthConnect maintains strict zero-knowledge architecture for demo purposes. All records, appointments, and care circle entries are stored directly in your browser's private local storage.
            </p>

            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" id="exportDataBtn">
                <i class="fas fa-file-export"></i> Export All Health Data (JSON)
              </button>
              <button class="btn btn-outline btn-sm" id="importDataBtn">
                <i class="fas fa-file-import"></i> Import Health Data
              </button>
              <button class="btn btn-outline btn-sm" id="resetDemoBtn" style="color:var(--warning);border-color:var(--warning);">
                <i class="fas fa-arrows-rotate"></i> Reset to Default Demo Data
              </button>
            </div>
            <input type="file" id="importFileInput" accept=".json" style="display:none;" />
          </div>
        </div>
      `;

      this.bindEvents(container, user);
    },

    bindEvents(container, user) {
      // Save Personal Details
      const savePersonalBtn = container.querySelector('#savePersonalBtn');
      if (savePersonalBtn) {
        savePersonalBtn.onclick = () => {
          const name = document.getElementById('pName').value.trim();
          const email = document.getElementById('pEmail').value.trim();
          const phone = document.getElementById('pPhone').value.trim();
          const age = document.getElementById('pAge').value;
          const gender = document.getElementById('pGender').value;
          const bloodGroup = document.getElementById('pBloodGroup').value;
          const address = document.getElementById('pAddress').value.trim();

          if (!name || !email || !phone) {
            window.HC_Components.showToast('Please provide your name, email, and phone', 'error');
            return;
          }

          const initials = name.split(' ').map(n=>n[0]).join('').toUpperCase().substring(0,2);

          window.HC_Storage.updateUserProfile({
            name, email, phone, age: parseInt(age, 10), gender, bloodGroup, address, avatar: initials
          });

          window.HC_Components.updateHeaderUser();
          window.HC_Components.showToast('Personal profile saved successfully!', 'success');
          this.render(container);
        };
      }

      // Save Medical Details
      const saveMedicalBtn = container.querySelector('#saveMedicalBtn');
      if (saveMedicalBtn) {
        saveMedicalBtn.onclick = () => {
          const allergies = document.getElementById('pAllergies').value.trim();
          const chronicConditions = document.getElementById('pConditions').value.trim();
          const emergencyContactName = document.getElementById('pEmergName').value.trim();
          const emergencyContactPhone = document.getElementById('pEmergPhone').value.trim();

          window.HC_Storage.updateUserProfile({
            allergies, chronicConditions, emergencyContactName, emergencyContactPhone
          });

          window.HC_Components.showToast('Emergency medical flags updated!', 'success');
        };
      }

      // Export JSON
      const exportBtn = container.querySelector('#exportDataBtn');
      if (exportBtn) {
        exportBtn.onclick = () => {
          const json = window.HC_Storage.exportData();
          const blob = new Blob([json], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `HealthConnect_Backup_${new Date().toISOString().split('T')[0]}.json`;
          a.click();
          URL.revokeObjectURL(url);
          window.HC_Components.showToast('Health data archive downloaded!', 'success');
        };
      }

      // Import JSON
      const importBtn = container.querySelector('#importDataBtn');
      const importInput = container.querySelector('#importFileInput');
      if (importBtn && importInput) {
        importBtn.onclick = () => importInput.click();
        importInput.onchange = (e) => {
          if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const success = window.HC_Storage.importData(event.target.result);
              if (success) {
                window.HC_Components.showToast('Data imported successfully!', 'success');
                this.render(container);
              } else {
                window.HC_Components.showToast('Failed to parse JSON file.', 'error');
              }
            };
            reader.readAsText(e.target.files[0]);
          }
        };
      }

      // Reset Demo Data
      const resetBtn = container.querySelector('#resetDemoBtn');
      if (resetBtn) {
        resetBtn.onclick = () => {
          window.HC_Components.confirm({
            title: 'Reset Demo Data',
            message: 'Are you sure you want to restore all pre-loaded medications, appointments, facilities, and donors? Custom changes will be reset.',
            confirmText: 'Reset Data',
            onConfirm: () => {
              window.HC_Storage.resetToDefaults();
              window.HC_Components.showToast('Restored default demo seed dataset.', 'success');
              window.location.hash = '#/dashboard';
            }
          });
        };
      }

      // Sign Out
      const logoutBtn = container.querySelector('#logoutBtn');
      if (logoutBtn) {
        logoutBtn.onclick = () => {
          window.HC_Auth.logout();
        };
      }
    }
  };

  window.HC_ProfileView = ProfileView;
})(window);
