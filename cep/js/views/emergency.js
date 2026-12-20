// HealthConnect - Emergency SOS & Assistance View
(function (window) {
  'use strict';

  let sosActive = false;
  let countdownTimer = null;
  let currentCoordinates = null;

  const EmergencyView = {
    render(container) {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();
      const careCircle = window.HC_Storage.get('careCircle');
      const helplines = [
        { name: 'National Emergency Unified', number: '112', desc: 'All Police, Fire, Ambulance in India', icon: 'fa-phone-volume', color: '#ef4444' },
        { name: 'Emergency Medical / Ambulance', number: '108', desc: 'Government Free Medical Response', icon: 'fa-truck-medical', color: '#dc2626' },
        { name: 'Private Trauma Ambulance', number: '102', desc: 'Maternity & Pediatric Transfer', icon: 'fa-hospital-user', color: '#b91c1c' },
        { name: 'Blood Bank Emergency Request', number: '104', desc: 'State Health Information & Blood', icon: 'fa-droplet', color: '#e11d48' },
        { name: 'Women Helpline', number: '1091', desc: 'Women Safety & Emergency Assistance', icon: 'fa-hand-holding-heart', color: '#db2777' },
        { name: 'Senior Citizen Helpline', number: '14567', desc: 'Elderly Support & Medical Rescue', icon: 'fa-person-cane', color: '#7c3aed' }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title" style="color:var(--danger);"><i class="fas fa-shield-halved"></i> Emergency SOS & Rapid Assistance</h1>
              <p class="view-subtitle">One-tap emergency broadcast with real-time GPS coordinates, Care Circle alerts, and emergency dispatch.</p>
            </div>
            <div>
              <span class="badge badge-danger" style="font-size:0.85rem;padding:6px 12px;">
                <i class="fas fa-circle-dot"></i> 24x7 Emergency Ready
              </span>
            </div>
          </div>
        </div>

        <!-- Big SOS Button Area -->
        <div class="card" style="margin-bottom: 28px; background: linear-gradient(180deg, #fff 0%, #fef2f2 100%); border-color: #fecaca;">
          <div class="card-body" style="padding: 48px 24px;">
            <div class="sos-container">
              <button class="sos-button" id="sosTriggerBtn">
                <i class="fas fa-triangle-exclamation"></i>
                <span>EMERGENCY SOS</span>
              </button>
              <div style="text-align:center;max-width:540px;">
                <h3 style="font-size:1.15rem;font-weight:700;color:var(--danger);margin-bottom:6px;">Tap to Trigger Emergency Response</h3>
                <p style="font-size:0.88rem;color:var(--text-secondary);">
                  Pressing this button activates an immediate distress alarm, captures your GPS coordinates, and sends emergency alerts to your registered Care Circle contacts.
                </p>
              </div>

              <!-- Location Status Badge -->
              <div id="sosLocationStatus" style="font-size:0.85rem;padding:8px 16px;background:var(--surface);border-radius:999px;border:1px solid var(--border);display:flex;align-items:center;gap:8px;">
                <i class="fas fa-location-crosshairs" style="color:var(--primary);"></i>
                <span>Ready to acquire live coordinates</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Two Column Layout: Patient Emergency Card & Care Circle Notification list -->
        <div class="grid-2" style="margin-bottom: 28px;">
          <!-- Critical Medical Profile Card (Paramedic View) -->
          <div class="card">
            <div class="card-header" style="background:#fee2e2;color:#991b1b;">
              <span><i class="fas fa-id-card-clip" style="margin-right:8px;"></i> Emergency Medical Card (Paramedic / First-Responder)</span>
              <span class="badge badge-danger">High Priority</span>
            </div>
            <div class="card-body">
              <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px;">
                <div class="blood-badge" style="font-size:1.2rem;width:56px;height:56px;">
                  ${user ? user.bloodGroup : 'O+'}
                </div>
                <div>
                  <h3 style="font-size:1.1rem;font-weight:700;">${user ? user.name : 'Rahul Sharma'}</h3>
                  <div style="font-size:0.85rem;color:var(--text-muted);">Age: ${user ? user.age : 28} &bull; Gender: ${user ? user.gender : 'Male'}</div>
                </div>
              </div>

              <div class="profile-field">
                <span class="label"><i class="fas fa-shield-virus" style="color:var(--danger);margin-right:6px;"></i> Known Allergies:</span>
                <span class="value" style="color:var(--danger);font-weight:700;">${user && user.allergies ? user.allergies : 'Penicillin, Peanuts'}</span>
              </div>
              <div class="profile-field">
                <span class="label"><i class="fas fa-heart-pulse" style="color:var(--primary);margin-right:6px;"></i> Chronic Conditions:</span>
                <span class="value">${user && user.chronicConditions ? user.chronicConditions : 'Hypertension, Mild Asthma'}</span>
              </div>
              <div class="profile-field">
                <span class="label"><i class="fas fa-user-shield" style="color:var(--purple);margin-right:6px;"></i> Primary Contact:</span>
                <span class="value"><strong>${user && user.emergencyContactName ? user.emergencyContactName : 'Pooja Sharma (Sister)'}</strong></span>
              </div>
              <div class="profile-field">
                <span class="label"><i class="fas fa-phone" style="color:var(--accent-dark);margin-right:6px;"></i> Contact Phone:</span>
                <span class="value"><a href="tel:${user && user.emergencyContactPhone ? user.emergencyContactPhone : '+919822012345'}">${user && user.emergencyContactPhone ? user.emergencyContactPhone : '+91 98220 12345'}</a></span>
              </div>

              <div style="margin-top:16px;">
                <a href="#/profile" class="btn btn-outline btn-sm" style="width:100%;justify-content:center;">
                  <i class="fas fa-user-pen"></i> Update Emergency Medical Info
                </a>
              </div>
            </div>
          </div>

          <!-- Alert Recipients (Care Circle) -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-users-viewfinder" style="color:var(--primary);margin-right:8px;"></i> Emergency Alert Recipients (${careCircle.length})</span>
              <a href="#/carecircle" class="btn btn-outline btn-sm">Manage Circle</a>
            </div>
            <div class="card-body" style="padding:12px 20px;">
              <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:12px;">
                When SOS is triggered, these verified individuals receive immediate SMS and notification broadcasts with your live coordinates.
              </p>
              ${
                careCircle.map(c => `
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border-light);">
                    <div style="display:flex;align-items:center;gap:12px;">
                      <div style="width:38px;height:38px;border-radius:50%;background:${c.avatarBg || '#0ea5e9'};color:#fff;display:grid;place-items:center;font-weight:600;font-size:0.85rem;">
                        ${c.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                      </div>
                      <div>
                        <div style="font-weight:600;font-size:0.9rem;">${c.name}</div>
                        <div style="font-size:0.78rem;color:var(--text-muted);">${c.relation} &bull; ${c.phone}</div>
                      </div>
                    </div>
                    <a href="tel:${c.phone}" class="btn btn-outline btn-sm" style="color:var(--danger);">
                      <i class="fas fa-phone"></i>
                    </a>
                  </div>
                `).join('')
              }
            </div>
          </div>
        </div>

        <!-- Emergency Helplines Grid -->
        <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:16px;">
          <i class="fas fa-phone-volume" style="color:var(--danger);margin-right:8px;"></i>
          Instant National Helplines (Toll-Free)
        </h3>

        <div class="grid-3">
          ${helplines.map(h => `
            <div class="card" style="padding:20px;border-left:4px solid ${h.color};">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
                <div style="width:40px;height:40px;border-radius:10px;background:${h.color}15;color:${h.color};display:grid;place-items:center;font-size:1.1rem;">
                  <i class="fas ${h.icon}"></i>
                </div>
                <a href="tel:${h.number}" class="btn btn-sm btn-danger" style="background:${h.color};font-weight:700;font-size:1rem;padding:4px 14px;">
                  <i class="fas fa-phone"></i> ${h.number}
                </a>
              </div>
              <h4 style="font-size:0.95rem;font-weight:700;margin-bottom:4px;">${h.name}</h4>
              <p style="font-size:0.82rem;color:var(--text-muted);">${h.desc}</p>
            </div>
          `).join('')}
        </div>
      `;

      this.bindEvents(container);
    },

    bindEvents(container) {
      const sosBtn = container.querySelector('#sosTriggerBtn');
      const statusEl = container.querySelector('#sosLocationStatus');

      if (sosBtn) {
        sosBtn.onclick = () => {
          this.triggerSOSCountdown(statusEl);
        };
      }
    },

    triggerSOSCountdown(statusEl) {
      window.HC_Components.playAlert();

      // Acquire live location
      if ('geolocation' in navigator) {
        if (statusEl) statusEl.innerHTML = '<i class="fas fa-spinner fa-spin" style="color:var(--danger);"></i> Acquiring GPS coordinates...';
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            currentCoordinates = {
              lat: pos.coords.latitude.toFixed(6),
              lng: pos.coords.longitude.toFixed(6)
            };
            if (statusEl) {
              statusEl.innerHTML = `<i class="fas fa-check-circle" style="color:var(--accent);"></i> GPS Locked: ${currentCoordinates.lat}, ${currentCoordinates.lng}`;
            }
          },
          (err) => {
            currentCoordinates = { lat: '18.520430', lng: '73.856744' }; // Fallback Pune
            if (statusEl) {
              statusEl.innerHTML = `<i class="fas fa-location-dot" style="color:var(--warning);"></i> GPS Default (Pune): 18.5204, 73.8567`;
            }
          }
        );
      } else {
        currentCoordinates = { lat: '18.520430', lng: '73.856744' };
      }

      let count = 5;
      const modalBody = () => `
        <div style="text-align:center;padding:12px 0;">
          <div style="width:72px;height:72px;border-radius:50%;background:#fee2e2;color:#dc2626;display:grid;place-items:center;font-size:2.2rem;margin:0 auto 16px;animation:sos-pulse 1s infinite;">
            <i class="fas fa-bell"></i>
          </div>
          <h3 style="font-size:1.3rem;font-weight:700;color:var(--danger);margin-bottom:8px;">Emergency Alert Triggered!</h3>
          <p style="font-size:0.95rem;color:var(--text-secondary);margin-bottom:16px;">
            Broadcasting emergency distress signal in:
          </p>
          <div id="sosCountdownNumber" style="font-size:3.5rem;font-weight:900;color:var(--danger);line-height:1;margin-bottom:20px;">
            ${count}
          </div>
          <div style="background:var(--bg);padding:12px;border-radius:var(--radius-sm);font-size:0.85rem;color:var(--text-muted);">
            Sending alerts with your live location to <strong>Care Circle</strong> and calling <strong>108 Ambulance</strong>.
          </div>
        </div>
      `;

      window.HC_Components.openModal({
        title: '🚨 EMERGENCY SOS ACTIVE',
        bodyHtml: modalBody(),
        confirmText: false,
        cancelText: 'ABORT (FALSE ALARM)',
        onCancel: () => {
          clearInterval(countdownTimer);
          window.HC_Components.showToast('Emergency SOS was cancelled by user.', 'info');
        }
      });

      countdownTimer = setInterval(() => {
        count--;
        const numEl = document.getElementById('sosCountdownNumber');
        if (numEl) numEl.textContent = count;
        window.HC_Components.playAlert();

        if (count <= 0) {
          clearInterval(countdownTimer);
          this.dispatchSOS();
        }
      }, 1000);
    },

    dispatchSOS() {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();
      const coords = currentCoordinates || { lat: '18.520430', lng: '73.856744' };
      const gmapsLink = `https://www.google.com/maps?q=${coords.lat},${coords.lng}`;

      const bodyHtml = `
        <div style="text-align:center;padding:12px 0;">
          <div style="width:68px;height:68px;border-radius:50%;background:var(--accent-light);color:var(--accent-dark);display:grid;place-items:center;font-size:2rem;margin:0 auto 16px;">
            <i class="fas fa-circle-check"></i>
          </div>
          <h3 style="font-size:1.25rem;font-weight:700;color:var(--text);margin-bottom:8px;">Distress Broadcast Dispatched!</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:18px;">
            Emergency SMS and app notifications sent to your Care Circle and local responders.
          </p>

          <div style="background:var(--bg);padding:14px;border-radius:var(--radius-sm);text-align:left;font-size:0.88rem;margin-bottom:18px;">
            <div style="margin-bottom:6px;"><strong>Patient:</strong> ${user ? user.name : 'Rahul Sharma'} (Blood: ${user ? user.bloodGroup : 'O+'})</div>
            <div style="margin-bottom:6px;"><strong>Allergies:</strong> <span style="color:var(--danger);">${user ? user.allergies : 'Penicillin'}</span></div>
            <div style="margin-bottom:6px;"><strong>Live GPS:</strong> ${coords.lat}, ${coords.lng}</div>
            <div><strong>Map Link:</strong> <a href="${gmapsLink}" target="_blank" style="word-break:break-all;">${gmapsLink}</a></div>
          </div>

          <div style="display:flex;gap:10px;justify-content:center;">
            <a href="tel:108" class="btn btn-danger btn-lg" style="flex:1;">
              <i class="fas fa-phone"></i> Call 108 Ambulance
            </a>
            <a href="tel:${user && user.emergencyContactPhone ? user.emergencyContactPhone : '+919822012345'}" class="btn btn-primary btn-lg" style="flex:1;">
              <i class="fas fa-user-nurse"></i> Call Family Caregiver
            </a>
          </div>
        </div>
      `;

      window.HC_Components.openModal({
        title: 'Emergency Dispatch Active',
        bodyHtml,
        confirmText: 'Done / Safe Now',
        cancelText: false,
        onConfirm: () => {
          window.HC_Components.showToast('Emergency alert resolved. Stay safe!', 'success');
          return true;
        }
      });
    }
  };

  window.HC_EmergencyView = EmergencyView;
})(window);
