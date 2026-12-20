// HealthConnect - Appointment Scheduling View
(function (window) {
  'use strict';

  let currentTab = 'all';
  let searchQuery = '';

  const AppointmentsView = {
    render(container) {
      const allApts = window.HC_Storage.get('appointments');

      const filtered = allApts.filter(a => {
        const matchesTab = currentTab === 'all' || a.status === currentTab;
        const matchesSearch = !searchQuery ||
          a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.hospital.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
      });

      const upcomingCount = allApts.filter(a => a.status === 'upcoming').length;
      const completedCount = allApts.filter(a => a.status === 'completed').length;
      const cancelledCount = allApts.filter(a => a.status === 'cancelled').length;

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-calendar-check" style="color:var(--primary);"></i> Appointment Scheduling</h1>
              <p class="view-subtitle">Book doctor consultations, manage clinic visits, and keep track of specialist appointments.</p>
            </div>
            <div>
              <button class="btn btn-primary btn-sm" id="bookAptBtn">
                <i class="fas fa-calendar-plus"></i> Book New Appointment
              </button>
            </div>
          </div>
        </div>

        <!-- Filter & Search -->
        <div class="filter-bar">
          <div class="search-input">
            <i class="fas fa-search"></i>
            <input type="text" id="aptSearchInput" placeholder="Search by doctor, specialty, or hospital..." value="${searchQuery}" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm ${currentTab === 'all' ? 'btn-primary' : 'btn-outline'}" data-tab="all">All (${allApts.length})</button>
            <button class="btn btn-sm ${currentTab === 'upcoming' ? 'btn-primary' : 'btn-outline'}" data-tab="upcoming">Upcoming (${upcomingCount})</button>
            <button class="btn btn-sm ${currentTab === 'completed' ? 'btn-primary' : 'btn-outline'}" data-tab="completed">Completed (${completedCount})</button>
            <button class="btn btn-sm ${currentTab === 'cancelled' ? 'btn-primary' : 'btn-outline'}" data-tab="cancelled">Cancelled (${cancelledCount})</button>
          </div>
        </div>

        <!-- Appointments List -->
        ${
          filtered.length === 0
            ? `<div class="card"><div class="empty-state">
                <i class="fas fa-calendar-xmark"></i>
                <h3>No appointments found</h3>
                <p>No consultations match the selected filter. Schedule a visit with your physician.</p>
                <button class="btn btn-primary btn-sm" id="bookAptEmptyBtn"><i class="fas fa-plus"></i> Book Appointment</button>
               </div></div>`
            : `<div class="grid-2">
                ${filtered.map(apt => `
                  <div class="item-card" data-id="${apt.id}">
                    <div class="item-card-header">
                      <div style="display:flex;gap:14px;align-items:flex-start;">
                        <div class="item-card-icon" style="background:${
                          apt.status === 'upcoming' ? 'linear-gradient(135deg, #0ea5e9, #38bdf8)' :
                          apt.status === 'completed' ? 'linear-gradient(135deg, #06d6a0, #34d399)' :
                          'linear-gradient(135deg, #ef4444, #f87171)'
                        }">
                          <i class="fas fa-user-doctor"></i>
                        </div>
                        <div>
                          <h3>${apt.doctorName}</h3>
                          <div class="meta">
                            <span class="badge badge-info" style="font-size:0.75rem;">${apt.specialty}</span> &bull; ${apt.hospital}
                          </div>
                        </div>
                      </div>
                      <div class="item-card-actions">
                        <button class="btn btn-ghost btn-icon edit-apt-btn" data-id="${apt.id}" title="Edit / Reschedule"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-ghost btn-icon delete-apt-btn" data-id="${apt.id}" title="Delete" style="color:var(--danger);"><i class="fas fa-trash-alt"></i></button>
                      </div>
                    </div>

                    <div style="background:var(--bg);border-radius:var(--radius-sm);padding:14px;margin:12px 0;">
                      <div class="item-card-detail">
                        <i class="far fa-calendar-alt" style="color:var(--primary);"></i>
                        <span>Date & Time: <strong>${apt.date}</strong> at <strong>${apt.time}</strong></span>
                      </div>
                      <div class="item-card-detail">
                        <i class="fas fa-video" style="color:var(--purple);"></i>
                        <span>Type: <strong>${apt.type}</strong></span>
                      </div>
                      ${apt.notes ? `
                        <div class="item-card-detail">
                          <i class="fas fa-notes-medical" style="color:var(--warning);"></i>
                          <span>Notes: <em>${apt.notes}</em></span>
                        </div>
                      ` : ''}
                    </div>

                    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;">
                      <span class="badge ${
                        apt.status === 'upcoming' ? 'badge-info' :
                        apt.status === 'completed' ? 'badge-success' : 'badge-danger'
                      }">
                        ${apt.status === 'upcoming' ? 'Upcoming' : apt.status === 'completed' ? 'Completed' : 'Cancelled'}
                      </span>
                      <div style="display:flex;gap:6px;">
                        ${apt.status === 'upcoming' ? `
                          <button class="btn btn-outline btn-sm cancel-apt-btn" data-id="${apt.id}" style="color:var(--danger);">Cancel</button>
                          <button class="btn btn-success btn-sm complete-apt-btn" data-id="${apt.id}">Done</button>
                        ` : `
                          <button class="btn btn-outline btn-sm reactivate-apt-btn" data-id="${apt.id}">Reschedule</button>
                        `}
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>`
        }
      `;

      this.bindEvents(container);
    },

    bindEvents(container) {
      // Search
      const searchInput = container.querySelector('#aptSearchInput');
      if (searchInput) {
        searchInput.oninput = (e) => {
          searchQuery = e.target.value;
          this.render(container);
        };
      }

      // Filter tabs
      container.querySelectorAll('[data-tab]').forEach(btn => {
        btn.onclick = () => {
          currentTab = btn.dataset.tab;
          this.render(container);
        };
      });

      // Book button
      const bookBtn = container.querySelector('#bookAptBtn');
      const bookEmptyBtn = container.querySelector('#bookAptEmptyBtn');
      if (bookBtn) bookBtn.onclick = () => this.showAptModal(null, container);
      if (bookEmptyBtn) bookEmptyBtn.onclick = () => this.showAptModal(null, container);

      // Edit / Reschedule
      container.querySelectorAll('.edit-apt-btn, .reactivate-apt-btn').forEach(btn => {
        btn.onclick = () => {
          const apt = window.HC_Storage.findById('appointments', btn.dataset.id);
          if (apt) this.showAptModal(apt, container);
        };
      });

      // Complete
      container.querySelectorAll('.complete-apt-btn').forEach(btn => {
        btn.onclick = () => {
          window.HC_Storage.update('appointments', btn.dataset.id, { status: 'completed' });
          window.HC_Components.showToast('Appointment marked as completed', 'success');
          this.render(container);
        };
      });

      // Cancel
      container.querySelectorAll('.cancel-apt-btn').forEach(btn => {
        btn.onclick = () => {
          window.HC_Components.confirm({
            title: 'Cancel Appointment',
            message: 'Are you sure you want to cancel this scheduled appointment?',
            confirmText: 'Yes, Cancel',
            onConfirm: () => {
              window.HC_Storage.update('appointments', btn.dataset.id, { status: 'cancelled' });
              window.HC_Components.showToast('Appointment cancelled', 'info');
              this.render(container);
            }
          });
        };
      });

      // Delete
      container.querySelectorAll('.delete-apt-btn').forEach(btn => {
        btn.onclick = () => {
          window.HC_Components.confirm({
            title: 'Delete Appointment Record',
            message: 'This will permanently delete this appointment from your history.',
            confirmText: 'Delete',
            onConfirm: () => {
              window.HC_Storage.delete('appointments', btn.dataset.id);
              window.HC_Components.showToast('Appointment record removed', 'success');
              this.render(container);
            }
          });
        };
      });
    },

    showAptModal(apt, container) {
      const isEdit = !!apt;
      const facilities = window.HC_Storage.get('facilities');
      const today = new Date().toISOString().split('T')[0];

      const bodyHtml = `
        <form id="aptForm">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Doctor Name *</label>
              <input type="text" class="form-input" id="aDoctor" required value="${apt ? apt.doctorName : ''}" placeholder="e.g. Dr. Ananya Joshi" />
            </div>
            <div class="form-group">
              <label class="form-label">Medical Specialty *</label>
              <select class="form-select" id="aSpecialty">
                <option value="General Physician" ${apt && apt.specialty === 'General Physician' ? 'selected' : ''}>General Physician</option>
                <option value="Cardiologist" ${apt && apt.specialty === 'Cardiologist' ? 'selected' : ''}>Cardiologist</option>
                <option value="Pulmonologist" ${apt && apt.specialty === 'Pulmonologist' ? 'selected' : ''}>Pulmonologist</option>
                <option value="Neurologist" ${apt && apt.specialty === 'Neurologist' ? 'selected' : ''}>Neurologist</option>
                <option value="Ophthalmologist" ${apt && apt.specialty === 'Ophthalmologist' ? 'selected' : ''}>Ophthalmologist</option>
                <option value="Orthopedic" ${apt && apt.specialty === 'Orthopedic' ? 'selected' : ''}>Orthopedic</option>
                <option value="Dermatologist" ${apt && apt.specialty === 'Dermatologist' ? 'selected' : ''}>Dermatologist</option>
                <option value="Gynecologist" ${apt && apt.specialty === 'Gynecologist' ? 'selected' : ''}>Gynecologist</option>
                <option value="Pediatrician" ${apt && apt.specialty === 'Pediatrician' ? 'selected' : ''}>Pediatrician</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Hospital / Healthcare Facility *</label>
            <input type="text" class="form-input" id="aHospital" list="facilityOptions" required value="${apt ? apt.hospital : ''}" placeholder="Type or select facility" />
            <datalist id="facilityOptions">
              ${facilities.map(f => `<option value="${f.name}">`).join('')}
            </datalist>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Appointment Date *</label>
              <input type="date" class="form-input" id="aDate" required value="${apt ? apt.date : today}" />
            </div>
            <div class="form-group">
              <label class="form-label">Time Slot *</label>
              <input type="text" class="form-input" id="aTime" required value="${apt ? apt.time : '10:30 AM'}" placeholder="e.g. 10:30 AM" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Consultation Type</label>
              <select class="form-select" id="aType">
                <option value="In-Person Consultation" ${apt && apt.type === 'In-Person Consultation' ? 'selected' : ''}>In-Person Consultation</option>
                <option value="Video Tele-Consultation" ${apt && apt.type === 'Video Tele-Consultation' ? 'selected' : ''}>Video Tele-Consultation</option>
                <option value="Follow-up" ${apt && apt.type === 'Follow-up' ? 'selected' : ''}>Follow-up</option>
                <option value="Routine Checkup" ${apt && apt.type === 'Routine Checkup' ? 'selected' : ''}>Routine Checkup</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Status</label>
              <select class="form-select" id="aStatus">
                <option value="upcoming" ${!apt || apt.status === 'upcoming' ? 'selected' : ''}>Upcoming</option>
                <option value="completed" ${apt && apt.status === 'completed' ? 'selected' : ''}>Completed</option>
                <option value="cancelled" ${apt && apt.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Consultation Notes / Reason</label>
            <textarea class="form-textarea" id="aNotes" rows="2" placeholder="e.g. Blood pressure review, symptoms observed...">${apt ? apt.notes : ''}</textarea>
          </div>
        </form>
      `;

      window.HC_Components.openModal({
        title: isEdit ? 'Reschedule / Edit Appointment' : 'Book New Appointment',
        bodyHtml,
        confirmText: isEdit ? 'Save Changes' : 'Confirm Booking',
        onConfirm: () => {
          const doctorName = document.getElementById('aDoctor').value.trim();
          const specialty = document.getElementById('aSpecialty').value;
          const hospital = document.getElementById('aHospital').value.trim();
          const date = document.getElementById('aDate').value;
          const time = document.getElementById('aTime').value.trim();
          const type = document.getElementById('aType').value;
          const status = document.getElementById('aStatus').value;
          const notes = document.getElementById('aNotes').value.trim();

          if (!doctorName || !hospital || !date || !time) {
            window.HC_Components.showToast('Please fill in required fields (Doctor, Hospital, Date, Time)', 'error');
            return false;
          }

          const payload = { doctorName, specialty, hospital, date, time, type, status, notes };

          if (isEdit) {
            window.HC_Storage.update('appointments', apt.id, payload);
            window.HC_Components.showToast('Appointment updated successfully', 'success');
          } else {
            window.HC_Storage.add('appointments', payload);
            window.HC_Components.showToast('Appointment booked successfully! Added to your schedule.', 'success');
          }

          this.render(container);
          return true;
        }
      });
    }
  };

  window.HC_AppointmentsView = AppointmentsView;
})(window);
