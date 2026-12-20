// HealthConnect - Blood Donor Network View
(function (window) {
  'use strict';

  let selectedBloodGroup = 'all';
  let selectedCity = 'all';
  let searchQuery = '';

  const DonorsView = {
    render(container) {
      const allDonors = window.HC_Storage.get('bloodDonors');

      const filtered = allDonors.filter(d => {
        const matchesBg = selectedBloodGroup === 'all' || d.bloodGroup === selectedBloodGroup;
        const matchesCity = selectedCity === 'all' || d.city.toLowerCase() === selectedCity.toLowerCase();
        const matchesSearch = !searchQuery ||
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.city.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesBg && matchesCity && matchesSearch;
      });

      const bloodGroups = ['all', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
      const cities = ['all', 'Pune', 'Mumbai'];

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-droplet" style="color:var(--danger);"></i> Blood Donor Network</h1>
              <p class="view-subtitle">Connect with volunteer blood donors in real-time or register to save lives during critical shortages.</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" id="requestBloodBtn" style="color:var(--danger);border-color:var(--danger);">
                <i class="fas fa-triangle-exclamation"></i> Request Urgent Blood
              </button>
              <button class="btn btn-primary btn-sm" id="registerDonorBtn">
                <i class="fas fa-hand-holding-heart"></i> Register as Donor
              </button>
            </div>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="filter-bar">
          <div class="search-input">
            <i class="fas fa-search"></i>
            <input type="text" id="donorSearchInput" placeholder="Search by donor name, city, locality..." value="${searchQuery}" />
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <select class="form-select" id="bloodGroupFilter" style="width:auto;padding:8px 12px;font-size:0.85rem;">
              ${bloodGroups.map(bg => `
                <option value="${bg}" ${selectedBloodGroup === bg ? 'selected' : ''}>
                  ${bg === 'all' ? 'All Blood Groups' : bg}
                </option>
              `).join('')}
            </select>

            <select class="form-select" id="cityFilter" style="width:auto;padding:8px 12px;font-size:0.85rem;">
              ${cities.map(c => `
                <option value="${c}" ${selectedCity === c ? 'selected' : ''}>
                  ${c === 'all' ? 'All Cities' : c}
                </option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Blood Donors Grid -->
        ${
          filtered.length === 0
            ? `<div class="card"><div class="empty-state">
                <i class="fas fa-droplet-slash"></i>
                <h3>No blood donors found</h3>
                <p>No registered donors match this blood group or city. Try selecting 'All' or broadcast an urgent request.</p>
               </div></div>`
            : `<div class="grid-2" style="margin-bottom:32px;">
                ${filtered.map(d => `
                  <div class="card item-card" data-donor-id="${d.id}">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
                      <div style="display:flex;gap:14px;align-items:center;">
                        <div class="blood-badge">
                          ${d.bloodGroup}
                        </div>
                        <div>
                          <h4 style="font-size:1rem;font-weight:700;margin-bottom:2px;">${d.name}</h4>
                          <div style="font-size:0.82rem;color:var(--text-muted);">
                            <i class="fas fa-location-dot" style="color:var(--danger);margin-right:4px;"></i> ${d.area}, ${d.city}
                          </div>
                        </div>
                      </div>
                      <span class="badge ${d.available ? 'badge-success' : 'badge-neutral'}">
                        ${d.available ? '● Ready to Donate' : 'Unavailable'}
                      </span>
                    </div>

                    <div style="background:var(--bg);border-radius:var(--radius-sm);padding:10px 14px;font-size:0.82rem;margin-bottom:14px;">
                      <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                        <span><i class="fas fa-heart" style="color:var(--danger);"></i> Total Donations: <strong>${d.donationsCount || 1} times</strong></span>
                        <span><i class="far fa-calendar-check"></i> Last: ${d.lastDonated || 'Recent'}</span>
                      </div>
                    </div>

                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:0.8rem;color:var(--text-muted);"><i class="fas fa-shield-halved" style="color:var(--accent);"></i> Verified Donor</span>
                      <div style="display:flex;gap:8px;">
                        <a href="tel:${d.phone}" class="btn btn-outline btn-sm" style="color:var(--accent-dark);">
                          <i class="fas fa-phone"></i> Call Donor
                        </a>
                        <button class="btn btn-primary btn-sm request-single-btn" data-name="${d.name}" data-bg="${d.bloodGroup}">
                          <i class="fas fa-paper-plane"></i> Request
                        </button>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>`
        }

        <!-- Blood Compatibility Matrix Reference -->
        <div class="card">
          <div class="card-header">
            <span><i class="fas fa-table-cells" style="color:var(--primary);margin-right:8px;"></i> Universal Blood Group Compatibility Chart</span>
            <span class="badge badge-info">Medical Reference</span>
          </div>
          <div class="card-body" style="overflow-x:auto;">
            <table class="data-table compat-table">
              <thead>
                <tr>
                  <th>Recipient Blood Group</th>
                  <th>Compatible Donor Types (Can Receive From)</th>
                  <th>Can Donate Blood To</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>O-</strong></td>
                  <td><span class="badge badge-danger">O-</span></td>
                  <td><strong>Everyone (Universal Red Cell Donor)</strong></td>
                </tr>
                <tr>
                  <td><strong>O+</strong></td>
                  <td>O+, O-</td>
                  <td>O+, A+, B+, AB+</td>
                </tr>
                <tr>
                  <td><strong>A-</strong></td>
                  <td>A-, O-</td>
                  <td>A-, A+, AB-, AB+</td>
                </tr>
                <tr>
                  <td><strong>A+</strong></td>
                  <td>A+, A-, O+, O-</td>
                  <td>A+, AB+</td>
                </tr>
                <tr>
                  <td><strong>B-</strong></td>
                  <td>B-, O-</td>
                  <td>B-, B+, AB-, AB+</td>
                </tr>
                <tr>
                  <td><strong>B+</strong></td>
                  <td>B+, B-, O+, O-</td>
                  <td>B+, AB+</td>
                </tr>
                <tr>
                  <td><strong>AB-</strong></td>
                  <td>AB-, A-, B-, O-</td>
                  <td>AB-, AB+</td>
                </tr>
                <tr>
                  <td><strong>AB+</strong></td>
                  <td><strong>Everyone (Universal Recipient)</strong></td>
                  <td><span class="badge badge-purple">AB+ only</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `;

      this.bindEvents(container);
    },

    bindEvents(container) {
      // Search input
      const searchInput = container.querySelector('#donorSearchInput');
      if (searchInput) {
        searchInput.oninput = (e) => {
          searchQuery = e.target.value;
          this.render(container);
        };
      }

      // Blood group filter dropdown
      const bgFilter = container.querySelector('#bloodGroupFilter');
      if (bgFilter) {
        bgFilter.onchange = (e) => {
          selectedBloodGroup = e.target.value;
          this.render(container);
        };
      }

      // City filter dropdown
      const cityFilter = container.querySelector('#cityFilter');
      if (cityFilter) {
        cityFilter.onchange = (e) => {
          selectedCity = e.target.value;
          this.render(container);
        };
      }

      // Register as Donor
      const registerBtn = container.querySelector('#registerDonorBtn');
      if (registerBtn) {
        registerBtn.onclick = () => this.showRegisterModal(container);
      }

      // Request Urgent Blood
      const requestBtn = container.querySelector('#requestBloodBtn');
      if (requestBtn) {
        requestBtn.onclick = () => this.showUrgentRequestModal();
      }

      // Request single donor
      container.querySelectorAll('.request-single-btn').forEach(btn => {
        btn.onclick = () => {
          const name = btn.dataset.name;
          const bg = btn.dataset.bg;
          window.HC_Components.showToast(`Emergency request pinged to ${name} (${bg})!`, 'success');
        };
      });
    },

    showRegisterModal(container) {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();
      const today = new Date().toISOString().split('T')[0];

      const bodyHtml = `
        <form id="donorForm">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Full Name *</label>
              <input type="text" class="form-input" id="dName" required value="${user ? user.name : ''}" />
            </div>
            <div class="form-group">
              <label class="form-label">Blood Group *</label>
              <select class="form-select" id="dBloodGroup">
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
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">City *</label>
              <input type="text" class="form-input" id="dCity" required value="Pune" />
            </div>
            <div class="form-group">
              <label class="form-label">Area / Locality *</label>
              <input type="text" class="form-input" id="dArea" required placeholder="e.g. Kothrud, Baner" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" class="form-input" id="dPhone" required value="${user ? user.phone : '+91 '}" />
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-input" id="dEmail" value="${user ? user.email : ''}" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Last Blood Donation Date</label>
            <input type="date" class="form-input" id="dLastDonated" value="${today}" />
          </div>

          <div style="background:var(--accent-light);padding:12px;border-radius:var(--radius-sm);font-size:0.82rem;color:var(--accent-dark);">
            <i class="fas fa-circle-check"></i> By registering, your contact will be made visible to verified emergency blood seekers.
          </div>
        </form>
      `;

      window.HC_Components.openModal({
        title: 'Volunteer as a Blood Donor',
        bodyHtml,
        confirmText: 'Register as Donor',
        onConfirm: () => {
          const name = document.getElementById('dName').value.trim();
          const bloodGroup = document.getElementById('dBloodGroup').value;
          const city = document.getElementById('dCity').value.trim();
          const area = document.getElementById('dArea').value.trim();
          const phone = document.getElementById('dPhone').value.trim();
          const email = document.getElementById('dEmail').value.trim();
          const lastDonated = document.getElementById('dLastDonated').value;

          if (!name || !city || !area || !phone) {
            window.HC_Components.showToast('Please fill in required fields', 'error');
            return false;
          }

          const newDonor = {
            name, bloodGroup, city, area, phone, email, lastDonated,
            available: true,
            donationsCount: 1
          };

          window.HC_Storage.add('bloodDonors', newDonor);
          window.HC_Components.showToast('Thank you! You are now registered as an active blood donor.', 'success');
          this.render(container);
          return true;
        }
      });
    },

    showUrgentRequestModal() {
      const bodyHtml = `
        <form id="urgentRequestForm">
          <div class="form-group">
            <label class="form-label">Patient Name *</label>
            <input type="text" class="form-input" id="reqPatient" required placeholder="e.g. Ramesh Kulkarni" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Required Blood Group *</label>
              <select class="form-select" id="reqBloodGroup">
                <option value="O-">O- (Urgent Universal)</option>
                <option value="O+">O+</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Units Needed *</label>
              <input type="number" class="form-input" id="reqUnits" min="1" max="10" value="2" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Hospital Name & City *</label>
            <input type="text" class="form-input" id="reqHospital" required placeholder="e.g. Sahyadri Hospital, Pune" />
          </div>
          <div class="form-group">
            <label class="form-label">Contact Attendant Phone *</label>
            <input type="tel" class="form-input" id="reqPhone" required placeholder="+91 98000 00000" />
          </div>
        </form>
      `;

      window.HC_Components.openModal({
        title: '🚨 Broadcast Urgent Blood Request',
        bodyHtml,
        confirmText: 'Broadcast Alert',
        onConfirm: () => {
          const patient = document.getElementById('reqPatient').value.trim();
          const bg = document.getElementById('reqBloodGroup').value;
          const hospital = document.getElementById('reqHospital').value.trim();

          if (!patient || !hospital) {
            window.HC_Components.showToast('Please fill in patient name and hospital', 'error');
            return false;
          }

          window.HC_Components.playAlert();
          window.HC_Components.showToast(`🚨 Urgent ${bg} blood broadcast sent to all registered donors in your area!`, 'success', 6000);
          return true;
        }
      });
    }
  };

  window.HC_DonorsView = DonorsView;
})(window);
