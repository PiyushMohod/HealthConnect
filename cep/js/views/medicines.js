// HealthConnect - Medicine Management View
(function (window) {
  'use strict';

  let currentFilter = 'all';
  let searchQuery = '';

  const MedicinesView = {
    render(container) {
      const allMeds = window.HC_Storage.get('medications');
      
      const filtered = allMeds.filter(m => {
        const matchesFilter = currentFilter === 'all' || m.status === currentFilter;
        const matchesSearch = !searchQuery || 
          m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.purpose.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.dosage.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
      });

      const activeCount = allMeds.filter(m => m.status === 'active').length;
      const completedCount = allMeds.filter(m => m.status === 'completed').length;

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-pills" style="color:var(--accent);"></i> Medicine Management</h1>
              <p class="view-subtitle">Track prescriptions, set dosage reminders, and manage daily medication schedules.</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" id="testReminderBtn">
                <i class="fas fa-bell"></i> Test Reminder Alert
              </button>
              <button class="btn btn-primary btn-sm" id="addMedicineBtn">
                <i class="fas fa-plus"></i> Add New Medicine
              </button>
            </div>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="filter-bar">
          <div class="search-input">
            <i class="fas fa-search"></i>
            <input type="text" id="medSearchInput" placeholder="Search by medicine name, dosage, or condition..." value="${searchQuery}" />
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm ${currentFilter === 'all' ? 'btn-primary' : 'btn-outline'}" data-filter="all">All (${allMeds.length})</button>
            <button class="btn btn-sm ${currentFilter === 'active' ? 'btn-primary' : 'btn-outline'}" data-filter="active">Active (${activeCount})</button>
            <button class="btn btn-sm ${currentFilter === 'completed' ? 'btn-primary' : 'btn-outline'}" data-filter="completed">Completed (${completedCount})</button>
          </div>
        </div>

        <!-- Medicine Cards Grid -->
        ${
          filtered.length === 0
            ? `<div class="card"><div class="empty-state">
                <i class="fas fa-prescription-bottle-medical"></i>
                <h3>No medicines found</h3>
                <p>Try clearing your search filter or add a new prescription.</p>
                <button class="btn btn-primary btn-sm" id="addMedicineEmptyBtn"><i class="fas fa-plus"></i> Add Medicine</button>
               </div></div>`
            : `<div class="grid-2">
                ${filtered.map(med => `
                  <div class="item-card" data-id="${med.id}">
                    <div class="item-card-header">
                      <div style="display:flex;gap:14px;align-items:flex-start;">
                        <div class="item-card-icon" style="background:${med.status === 'active' ? 'linear-gradient(135deg, #06d6a0, #34d399)' : 'linear-gradient(135deg, #94a3b8, #64748b)'}">
                          <i class="fas fa-tablets"></i>
                        </div>
                        <div>
                          <h3>${med.name}</h3>
                          <div class="meta"><i class="fas fa-flask"></i> <strong>${med.dosage}</strong> &bull; ${med.purpose || 'Health supplement'}</div>
                        </div>
                      </div>
                      <div class="item-card-actions">
                        <button class="btn btn-ghost btn-icon edit-med-btn" data-id="${med.id}" title="Edit"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-ghost btn-icon delete-med-btn" data-id="${med.id}" title="Delete" style="color:var(--danger);"><i class="fas fa-trash-alt"></i></button>
                      </div>
                    </div>

                    <div style="background:var(--bg);border-radius:var(--radius-sm);padding:12px;margin:12px 0;">
                      <div class="item-card-detail">
                        <i class="far fa-clock" style="color:var(--primary);"></i>
                        <span>Schedule: <strong>${med.frequency}</strong> at <strong>${med.time}</strong></span>
                      </div>
                      <div class="item-card-detail">
                        <i class="fas fa-calendar-day" style="color:var(--purple);"></i>
                        <span>Duration: ${med.startDate} &rarr; ${med.endDate || 'Ongoing'}</span>
                      </div>
                      ${med.instructions ? `
                        <div class="item-card-detail">
                          <i class="fas fa-circle-info" style="color:var(--warning);"></i>
                          <span><em>${med.instructions}</em></span>
                        </div>
                      ` : ''}
                    </div>

                    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;">
                      <span class="badge ${med.status === 'active' ? 'badge-success' : 'badge-neutral'}">
                        ${med.status === 'active' ? '● Active Treatment' : '✓ Completed Course'}
                      </span>
                      <button class="btn btn-outline btn-sm toggle-status-btn" data-id="${med.id}">
                        ${med.status === 'active' ? 'Mark Completed' : 'Reactivate'}
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>`
        }
      `;

      this.bindEvents(container);
    },

    bindEvents(container) {
      // Search input
      const searchInput = container.querySelector('#medSearchInput');
      if (searchInput) {
        searchInput.oninput = (e) => {
          searchQuery = e.target.value;
          this.render(container);
        };
      }

      // Filter tabs
      container.querySelectorAll('[data-filter]').forEach(btn => {
        btn.onclick = () => {
          currentFilter = btn.dataset.filter;
          this.render(container);
        };
      });

      // Add buttons
      const addBtn = container.querySelector('#addMedicineBtn');
      const addEmptyBtn = container.querySelector('#addMedicineEmptyBtn');
      if (addBtn) addBtn.onclick = () => this.showMedModal(null, container);
      if (addEmptyBtn) addEmptyBtn.onclick = () => this.showMedModal(null, container);

      // Edit buttons
      container.querySelectorAll('.edit-med-btn').forEach(btn => {
        btn.onclick = () => {
          const med = window.HC_Storage.findById('medications', btn.dataset.id);
          if (med) this.showMedModal(med, container);
        };
      });

      // Delete buttons
      container.querySelectorAll('.delete-med-btn').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.id;
          window.HC_Components.confirm({
            title: 'Delete Medication',
            message: 'Are you sure you want to remove this medication from your schedule?',
            confirmText: 'Delete',
            onConfirm: () => {
              window.HC_Storage.delete('medications', id);
              window.HC_Components.showToast('Medication deleted successfully', 'success');
              this.render(container);
            }
          });
        };
      });

      // Toggle status buttons
      container.querySelectorAll('.toggle-status-btn').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.id;
          const med = window.HC_Storage.findById('medications', id);
          if (med) {
            const newStatus = med.status === 'active' ? 'completed' : 'active';
            window.HC_Storage.update('medications', id, { status: newStatus });
            window.HC_Components.showToast(`Medication marked as ${newStatus}`, 'success');
            this.render(container);
          }
        };
      });

      // Test Reminder Alert
      const reminderBtn = container.querySelector('#testReminderBtn');
      if (reminderBtn) {
        reminderBtn.onclick = () => {
          window.HC_Components.playAlert();
          window.HC_Components.showToast('⏰ Reminder: Take Amlodipine 5mg with water after food!', 'info', 5000);

          if ('Notification' in window) {
            if (Notification.permission === 'granted') {
              new Notification('HealthConnect Medicine Reminder', {
                body: 'Time to take: Amlodipine 5mg (BP control)',
                icon: 'https://cdn-icons-png.flaticon.com/512/2966/2966327.png'
              });
            } else if (Notification.permission !== 'denied') {
              Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                  new Notification('HealthConnect Medicine Reminder', {
                    body: 'Medicine notifications enabled! Take your scheduled dose on time.',
                    icon: 'https://cdn-icons-png.flaticon.com/512/2966/2966327.png'
                  });
                }
              });
            }
          }
        };
      }
    },

    showMedModal(med, container) {
      const isEdit = !!med;
      const today = new Date().toISOString().split('T')[0];

      const bodyHtml = `
        <form id="medForm">
          <div class="form-group">
            <label class="form-label">Medicine Name *</label>
            <input type="text" class="form-input" id="mName" required value="${med ? med.name : ''}" placeholder="e.g. Paracetamol, Metformin" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Dosage *</label>
              <input type="text" class="form-input" id="mDosage" required value="${med ? med.dosage : ''}" placeholder="e.g. 500 mg, 10 ml" />
            </div>
            <div class="form-group">
              <label class="form-label">Reminder Time *</label>
              <input type="time" class="form-input" id="mTime" required value="${med ? med.time : '09:00'}" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Frequency *</label>
              <select class="form-select" id="mFrequency">
                <option value="Once daily (Morning)" ${med && med.frequency.includes('Morning') ? 'selected' : ''}>Once daily (Morning)</option>
                <option value="Once daily (Night)" ${med && med.frequency.includes('Night') ? 'selected' : ''}>Once daily (Night)</option>
                <option value="Twice daily (Morning & Night)" ${med && med.frequency.includes('Twice') ? 'selected' : ''}>Twice daily (Morning & Night)</option>
                <option value="Thrice daily (After meals)" ${med && med.frequency.includes('Thrice') ? 'selected' : ''}>Thrice daily (After meals)</option>
                <option value="Weekly" ${med && med.frequency.includes('Weekly') ? 'selected' : ''}>Weekly</option>
                <option value="As needed (SOS)" ${med && med.frequency.includes('SOS') ? 'selected' : ''}>As needed (SOS)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Status</label>
              <select class="form-select" id="mStatus">
                <option value="active" ${!med || med.status === 'active' ? 'selected' : ''}>Active</option>
                <option value="completed" ${med && med.status === 'completed' ? 'selected' : ''}>Completed</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Start Date</label>
              <input type="date" class="form-input" id="mStartDate" value="${med ? med.startDate : today}" />
            </div>
            <div class="form-group">
              <label class="form-label">End Date</label>
              <input type="date" class="form-input" id="mEndDate" value="${med ? med.endDate : ''}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Condition / Purpose</label>
            <input type="text" class="form-input" id="mPurpose" value="${med ? med.purpose : ''}" placeholder="e.g. Hypertension, Diabetes, Allergy" />
          </div>
          <div class="form-group">
            <label class="form-label">Instructions / Notes</label>
            <textarea class="form-textarea" id="mInstructions" rows="2" placeholder="e.g. Take with warm water after breakfast">${med ? med.instructions : ''}</textarea>
          </div>
        </form>
      `;

      window.HC_Components.openModal({
        title: isEdit ? 'Edit Medication' : 'Add New Medication',
        bodyHtml,
        confirmText: isEdit ? 'Save Changes' : 'Add Medication',
        onConfirm: () => {
          const name = document.getElementById('mName').value.trim();
          const dosage = document.getElementById('mDosage').value.trim();
          const time = document.getElementById('mTime').value;
          const frequency = document.getElementById('mFrequency').value;
          const status = document.getElementById('mStatus').value;
          const startDate = document.getElementById('mStartDate').value;
          const endDate = document.getElementById('mEndDate').value;
          const purpose = document.getElementById('mPurpose').value.trim();
          const instructions = document.getElementById('mInstructions').value.trim();

          if (!name || !dosage || !time) {
            window.HC_Components.showToast('Please fill in required fields (Name, Dosage, Time)', 'error');
            return false;
          }

          const payload = {
            name, dosage, time, frequency, status, startDate, endDate, purpose, instructions
          };

          if (isEdit) {
            window.HC_Storage.update('medications', med.id, payload);
            window.HC_Components.showToast('Medication updated successfully', 'success');
          } else {
            window.HC_Storage.add('medications', payload);
            window.HC_Components.showToast('New medication added to schedule', 'success');
          }

          this.render(container);
          return true;
        }
      });
    }
  };

  window.HC_MedicinesView = MedicinesView;
})(window);
