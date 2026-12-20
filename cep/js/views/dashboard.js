// HealthConnect - Patient Dashboard View
(function (window) {
  'use strict';

  const DashboardView = {
    render(container) {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();
      const meds = window.HC_Storage.get('medications');
      const activeMeds = meds.filter(m => m.status === 'active');
      const apts = window.HC_Storage.get('appointments');
      const upcomingApts = apts.filter(a => a.status === 'upcoming');
      const records = window.HC_Storage.get('records');
      const careCircle = window.HC_Storage.get('careCircle');
      const careNotes = window.HC_Storage.get('careNotes');

      const todayStr = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-heart-pulse"></i> Welcome back, ${user ? user.name : 'Patient'}</h1>
              <p class="view-subtitle"><i class="far fa-calendar-alt"></i> ${todayStr} &bull; Blood Group: <strong>${user ? user.bloodGroup : 'O+'}</strong></p>
            </div>
            <div>
              <a href="#/emergency" class="btn btn-danger btn-sm" style="box-shadow: 0 4px 12px rgba(239,68,68,0.3);">
                <i class="fas fa-bell"></i> Quick SOS Alert
              </a>
            </div>
          </div>
        </div>

        <!-- 4 KPI Stat Cards -->
        <div class="stats-grid">
          <div class="stat-card" onclick="window.location.hash='#/medicines'" style="cursor:pointer;">
            <div class="stat-icon green"><i class="fas fa-pills"></i></div>
            <div>
              <div class="stat-value">${activeMeds.length}</div>
              <div class="stat-label">Active Medications</div>
            </div>
          </div>
          <div class="stat-card" onclick="window.location.hash='#/appointments'" style="cursor:pointer;">
            <div class="stat-icon blue"><i class="fas fa-calendar-check"></i></div>
            <div>
              <div class="stat-value">${upcomingApts.length}</div>
              <div class="stat-label">Upcoming Appointments</div>
            </div>
          </div>
          <div class="stat-card" onclick="window.location.hash='#/records'" style="cursor:pointer;">
            <div class="stat-icon purple"><i class="fas fa-file-medical"></i></div>
            <div>
              <div class="stat-value">${records.length}</div>
              <div class="stat-label">Stored Health Records</div>
            </div>
          </div>
          <div class="stat-card" onclick="window.location.hash='#/carecircle'" style="cursor:pointer;">
            <div class="stat-icon teal"><i class="fas fa-people-roof"></i></div>
            <div>
              <div class="stat-value">${careCircle.length}</div>
              <div class="stat-label">Care Circle Members</div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="card" style="margin-bottom: 28px;">
          <div class="card-header">
            <span><i class="fas fa-bolt" style="color:var(--warning);margin-right:8px;"></i> Quick Actions</span>
          </div>
          <div class="card-body">
            <div class="quick-actions">
              <a href="#/medicines" class="quick-action">
                <i class="fas fa-plus-circle" style="color:var(--accent);"></i>
                <span>Add Medicine</span>
              </a>
              <a href="#/appointments" class="quick-action">
                <i class="fas fa-calendar-plus" style="color:var(--primary);"></i>
                <span>Book Doctor</span>
              </a>
              <a href="#/records" class="quick-action">
                <i class="fas fa-file-arrow-up" style="color:var(--purple);"></i>
                <span>Upload Report</span>
              </a>
              <a href="#/facilities" class="quick-action">
                <i class="fas fa-map-location-dot" style="color:var(--warning);"></i>
                <span>Find Hospital</span>
              </a>
              <a href="#/donors" class="quick-action">
                <i class="fas fa-droplet" style="color:var(--pink);"></i>
                <span>Find Blood Donor</span>
              </a>
              <a href="#/emergency" class="quick-action">
                <i class="fas fa-shield-halved" style="color:var(--danger);"></i>
                <span>Emergency SOS</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Middle Section: Chart & Today Schedule -->
        <div class="grid-2" style="margin-bottom: 28px;">
          <!-- Health Analytics Chart -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-chart-line" style="color:var(--primary);margin-right:8px;"></i> 2026 Health Metrics & Vitals</span>
              <span class="badge badge-info">Monthly Trend</span>
            </div>
            <div class="card-body">
              <div style="height: 240px; position: relative;">
                <canvas id="healthAnalyticsChart"></canvas>
              </div>
            </div>
          </div>

          <!-- Active Medications Today -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-prescription-bottle-medical" style="color:var(--accent);margin-right:8px;"></i> Active Medications</span>
              <a href="#/medicines" class="btn btn-outline btn-sm">View All</a>
            </div>
            <div class="card-body" style="padding: 12px 20px;">
              ${
                activeMeds.length === 0
                  ? `<div class="empty-state" style="padding:24px 0;"><p>No active medications logged.</p></div>`
                  : activeMeds.slice(0, 3).map(m => `
                    <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border-light);">
                      <div style="display:flex;align-items:center;gap:12px;">
                        <div style="width:36px;height:36px;border-radius:8px;background:var(--accent-light);color:var(--accent-dark);display:grid;place-items:center;">
                          <i class="fas fa-capsules"></i>
                        </div>
                        <div>
                          <div style="font-weight:600;font-size:0.92rem;">${m.name} <span style="font-weight:400;color:var(--text-muted);font-size:0.8rem;">(${m.dosage})</span></div>
                          <div style="font-size:0.78rem;color:var(--text-muted);"><i class="far fa-clock"></i> ${m.frequency} &bull; ${m.time}</div>
                        </div>
                      </div>
                      <span class="badge badge-success">Active</span>
                    </div>
                  `).join('')
              }
            </div>
          </div>
        </div>

        <!-- Bottom Grid: Upcoming Appointments & Care Circle Notes -->
        <div class="grid-2">
          <!-- Upcoming Appointments -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-calendar-day" style="color:var(--primary);margin-right:8px;"></i> Upcoming Appointments</span>
              <a href="#/appointments" class="btn btn-outline btn-sm">Book New</a>
            </div>
            <div class="card-body" style="padding: 12px 20px;">
              ${
                upcomingApts.length === 0
                  ? `<div class="empty-state" style="padding:24px 0;"><p>No upcoming appointments scheduled.</p></div>`
                  : upcomingApts.slice(0, 2).map(a => `
                    <div style="padding:14px 0;border-bottom:1px solid var(--border-light);">
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                        <h4 style="font-size:0.95rem;font-weight:600;">${a.doctorName}</h4>
                        <span class="badge badge-info">${a.type}</span>
                      </div>
                      <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:4px;">
                        <i class="fas fa-user-doctor" style="margin-right:4px;"></i> ${a.specialty} &bull; ${a.hospital}
                      </div>
                      <div style="font-size:0.82rem;font-weight:500;color:var(--primary);">
                        <i class="far fa-clock" style="margin-right:4px;"></i> ${a.date} at ${a.time}
                      </div>
                    </div>
                  `).join('')
              }
            </div>
          </div>

          <!-- Care Circle Activity -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-comments" style="color:var(--purple);margin-right:8px;"></i> Care Circle Updates</span>
              <a href="#/carecircle" class="btn btn-outline btn-sm">Open Circle</a>
            </div>
            <div class="card-body">
              <div class="timeline">
                ${
                  careNotes.slice(0, 3).map(n => `
                    <div class="timeline-item">
                      <div class="time"><strong>${n.author}</strong> &bull; ${n.date}</div>
                      <div class="content">${n.content}</div>
                    </div>
                  `).join('')
                }
              </div>
            </div>
          </div>
        </div>
      `;

      // Render Chart.js
      setTimeout(() => {
        const canvas = document.getElementById('healthAnalyticsChart');
        if (canvas && window.Chart) {
          new window.Chart(canvas, {
            type: 'line',
            data: {
              labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
              datasets: [
                {
                  label: 'Systolic BP (mmHg)',
                  data: [126, 124, 122, 120, 121, 122],
                  borderColor: '#ef4444',
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  tension: 0.3,
                  fill: true
                },
                {
                  label: 'Diastolic BP (mmHg)',
                  data: [84, 82, 80, 78, 80, 82],
                  borderColor: '#0ea5e9',
                  backgroundColor: 'rgba(14, 165, 233, 0.08)',
                  tension: 0.3,
                  fill: true
                },
                {
                  label: 'Resting Pulse (bpm)',
                  data: [76, 74, 75, 72, 73, 74],
                  borderColor: '#06d6a0',
                  borderDash: [5, 5],
                  tension: 0.3,
                  fill: false
                }
              ]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
              },
              scales: {
                y: { min: 60, max: 140, ticks: { stepSize: 20 } }
              }
            }
          });
        }
      }, 50);
    }
  };

  window.HC_DashboardView = DashboardView;
})(window);
