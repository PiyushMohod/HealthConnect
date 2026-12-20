// HealthConnect - Care Circle View
(function (window) {
  'use strict';

  const CareCircleView = {
    render(container) {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();
      const circle = window.HC_Storage.get('careCircle');
      const notes = window.HC_Storage.get('careNotes');
      const meds = window.HC_Storage.get('medications').filter(m => m.status === 'active');
      const apts = window.HC_Storage.get('appointments').filter(a => a.status === 'upcoming');

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-people-roof" style="color:var(--teal);"></i> Care Circle</h1>
              <p class="view-subtitle">A collaborative health network connecting you with trusted family members, caregivers, and attending physicians.</p>
            </div>
            <div>
              <button class="btn btn-primary btn-sm" id="inviteMemberBtn">
                <i class="fas fa-user-plus"></i> Invite to Care Circle
              </button>
            </div>
          </div>
        </div>

        <!-- Info Banner -->
        <div class="card" style="margin-bottom:28px;background:linear-gradient(135deg,#f0fdfa,#e0f2fe);border-color:#ccfbf1;">
          <div class="card-body" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
            <div style="display:flex;align-items:center;gap:16px;">
              <div style="width:48px;height:48px;border-radius:12px;background:var(--accent);color:#fff;display:grid;place-items:center;font-size:1.3rem;">
                <i class="fas fa-hand-holding-hand"></i>
              </div>
              <div>
                <h3 style="font-size:1.05rem;font-weight:700;">Your Circle Code: <span style="font-family:monospace;background:#fff;padding:2px 8px;border-radius:6px;border:1px dashed var(--accent-dark);color:var(--accent-dark);">HC-${user ? user.id.slice(-4).toUpperCase() : '8472'}</span></h3>
                <p style="font-size:0.85rem;color:var(--text-secondary);">Family members can enter this code in their HealthConnect app to link accounts.</p>
              </div>
            </div>
            <button class="btn btn-outline btn-sm" id="copyCircleCodeBtn">
              <i class="fas fa-copy"></i> Copy Invite Link
            </button>
          </div>
        </div>

        <!-- Active Care Circle Members -->
        <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:16px;">
          <i class="fas fa-users" style="color:var(--primary);margin-right:8px;"></i>
          Active Caregivers & Physicians (${circle.length})
        </h3>

        <div class="grid-3" style="margin-bottom:32px;">
          ${
            circle.map(m => `
              <div class="card item-card" data-member-id="${m.id}">
                <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
                  <div style="width:48px;height:48px;border-radius:50%;background:${m.avatarBg || '#0ea5e9'};color:#fff;display:grid;place-items:center;font-size:1.1rem;font-weight:700;">
                    ${m.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                  </div>
                  <div>
                    <h4 style="font-size:1rem;font-weight:700;margin-bottom:2px;">${m.name}</h4>
                    <div style="font-size:0.82rem;color:var(--text-muted);">${m.relation}</div>
                  </div>
                </div>

                <div style="background:var(--bg);padding:10px 14px;border-radius:var(--radius-sm);font-size:0.82rem;margin-bottom:14px;">
                  <div style="margin-bottom:4px;">
                    <i class="fas fa-key" style="color:var(--warning);margin-right:4px;"></i>
                    <span>Permissions: <strong>${m.accessLevel}</strong></span>
                  </div>
                  <div>
                    <i class="fas fa-phone" style="color:var(--accent-dark);margin-right:4px;"></i>
                    <span>${m.phone}</span>
                  </div>
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="badge badge-success"><i class="fas fa-check"></i> Connected</span>
                  <div style="display:flex;gap:6px;">
                    <a href="tel:${m.phone}" class="btn btn-outline btn-sm" style="color:var(--primary);">
                      <i class="fas fa-phone"></i>
                    </a>
                    <button class="btn btn-ghost btn-icon remove-member-btn" data-id="${m.id}" title="Remove" style="color:var(--danger);">
                      <i class="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              </div>
            `).join('')
          }
        </div>

        <!-- Two Column Section: Shared Updates Feed & Shared Patient Status -->
        <div class="grid-2">
          <!-- Shared Care Notes Feed -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-clipboard-list" style="color:var(--purple);margin-right:8px;"></i> Shared Care Notes & Observations</span>
              <button class="btn btn-primary btn-sm" id="addCareNoteBtn">
                <i class="fas fa-plus"></i> Post Note
              </button>
            </div>
            <div class="card-body">
              <div class="timeline">
                ${
                  notes.map(n => `
                    <div class="timeline-item">
                      <div class="time">
                        <i class="fas fa-user-circle" style="color:var(--primary);margin-right:4px;"></i>
                        <strong>${n.author}</strong> &bull; ${n.date}
                      </div>
                      <div class="content" style="background:var(--bg);padding:10px 14px;border-radius:var(--radius-sm);margin-top:6px;">
                        ${n.content}
                      </div>
                    </div>
                  `).join('')
                }
              </div>
            </div>
          </div>

          <!-- Shared Health Summary Visible to Caregivers -->
          <div class="card">
            <div class="card-header">
              <span><i class="fas fa-eye" style="color:var(--accent-dark);margin-right:8px;"></i> What Your Circle Sees Today</span>
              <span class="badge badge-info">Real-Time Sync</span>
            </div>
            <div class="card-body">
              <h4 style="font-size:0.88rem;font-weight:700;color:var(--text-secondary);margin-bottom:10px;">
                <i class="fas fa-pills" style="color:var(--accent);margin-right:6px;"></i> Active Medications Tracked:
              </h4>
              <ul style="list-style:none;margin-bottom:20px;">
                ${meds.slice(0, 3).map(m => `
                  <li style="padding:6px 0;font-size:0.85rem;display:flex;justify-content:space-between;border-bottom:1px solid var(--border-light);">
                    <span>${m.name} (${m.dosage})</span>
                    <strong style="color:var(--primary);">${m.time}</strong>
                  </li>
                `).join('')}
              </ul>

              <h4 style="font-size:0.88rem;font-weight:700;color:var(--text-secondary);margin-bottom:10px;">
                <i class="fas fa-calendar-check" style="color:var(--primary);margin-right:6px;"></i> Upcoming Doctor Visits:
              </h4>
              <ul style="list-style:none;">
                ${apts.slice(0, 2).map(a => `
                  <li style="padding:6px 0;font-size:0.85rem;display:flex;justify-content:space-between;border-bottom:1px solid var(--border-light);">
                    <span>${a.doctorName} (${a.specialty})</span>
                    <span style="color:var(--text-muted);">${a.date}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>
      `;

      this.bindEvents(container);
    },

    bindEvents(container) {
      // Copy invite code
      const copyBtn = container.querySelector('#copyCircleCodeBtn');
      if (copyBtn) {
        copyBtn.onclick = () => {
          navigator.clipboard.writeText(window.location.origin + window.location.pathname + '#/carecircle');
          window.HC_Components.showToast('Care Circle invite link copied to clipboard!', 'success');
        };
      }

      // Invite Member
      const inviteBtn = container.querySelector('#inviteMemberBtn');
      if (inviteBtn) {
        inviteBtn.onclick = () => this.showInviteModal(container);
      }

      // Add Care Note
      const addNoteBtn = container.querySelector('#addCareNoteBtn');
      if (addNoteBtn) {
        addNoteBtn.onclick = () => this.showAddNoteModal(container);
      }

      // Remove member
      container.querySelectorAll('.remove-member-btn').forEach(btn => {
        btn.onclick = () => {
          window.HC_Components.confirm({
            title: 'Remove Member from Care Circle',
            message: 'Are you sure you want to revoke this person\'s access to your health details and alerts?',
            confirmText: 'Remove Access',
            onConfirm: () => {
              window.HC_Storage.delete('careCircle', btn.dataset.id);
              window.HC_Components.showToast('Member removed from Care Circle', 'success');
              this.render(container);
            }
          });
        };
      });
    },

    showInviteModal(container) {
      const bodyHtml = `
        <form id="inviteForm">
          <div class="form-group">
            <label class="form-label">Member Full Name *</label>
            <input type="text" class="form-input" id="invName" required placeholder="e.g. Ramesh Sharma" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Relationship *</label>
              <select class="form-select" id="invRelation">
                <option value="Family Member (Parent)">Parent</option>
                <option value="Family Member (Spouse)">Spouse</option>
                <option value="Family Member (Sibling)">Sibling</option>
                <option value="Family Member (Child)">Child</option>
                <option value="Primary Caregiver">Primary Caregiver</option>
                <option value="Personal Physician / Doctor">Doctor / Physician</option>
                <option value="Social Worker / Nurse">Social Worker / Nurse</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" class="form-input" id="invPhone" required placeholder="+91 98000 00000" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-input" id="invEmail" placeholder="family@email.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Data Access Level *</label>
            <select class="form-select" id="invAccess">
              <option value="Full Access (Records, Meds, SOS)">Full Access (Records, Medications, SOS Alerts)</option>
              <option value="Medical Records & Prescriptions">Medical Records & Prescriptions Only</option>
              <option value="Medication Schedule & Reminders">Medication Schedule & Reminders Only</option>
              <option value="Emergency Alerts Only">Emergency Alerts Only</option>
            </select>
          </div>
        </form>
      `;

      window.HC_Components.openModal({
        title: 'Invite to Your Care Circle',
        bodyHtml,
        confirmText: 'Send Invitation',
        onConfirm: () => {
          const name = document.getElementById('invName').value.trim();
          const relation = document.getElementById('invRelation').value;
          const phone = document.getElementById('invPhone').value.trim();
          const email = document.getElementById('invEmail').value.trim();
          const accessLevel = document.getElementById('invAccess').value;

          if (!name || !phone) {
            window.HC_Components.showToast('Please provide member name and phone number', 'error');
            return false;
          }

          const colors = ['#0ea5e9', '#06d6a0', '#8b5cf6', '#ec4899', '#f59e0b'];
          const randomColor = colors[Math.floor(Math.random() * colors.length)];

          const newMember = {
            name, relation, phone, email, accessLevel,
            status: 'Active',
            avatarBg: randomColor
          };

          window.HC_Storage.add('careCircle', newMember);
          window.HC_Components.showToast(`${name} was added to your Care Circle!`, 'success');
          this.render(container);
          return true;
        }
      });
    },

    showAddNoteModal(container) {
      const user = window.HC_Auth.getUser() || window.HC_Storage.getCurrentUser();
      const bodyHtml = `
        <form id="noteForm">
          <div class="form-group">
            <label class="form-label">Your Name / Role *</label>
            <input type="text" class="form-input" id="noteAuthor" value="${user ? user.name : 'Patient'}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Observation / Care Note *</label>
            <textarea class="form-textarea" id="noteContent" rows="3" required placeholder="e.g. Took blood pressure today: 120/80. Scheduled refill for next Monday."></textarea>
          </div>
        </form>
      `;

      window.HC_Components.openModal({
        title: 'Post Update to Care Circle',
        bodyHtml,
        confirmText: 'Post Note',
        onConfirm: () => {
          const author = document.getElementById('noteAuthor').value.trim();
          const content = document.getElementById('noteContent').value.trim();

          if (!author || !content) {
            window.HC_Components.showToast('Please fill in your note content', 'error');
            return false;
          }

          const now = new Date();
          const dateStr = now.toISOString().split('T')[0] + ' ' + now.toTimeString().substring(0, 5);

          const newNote = { author, content, date: dateStr };
          window.HC_Storage.add('careNotes', newNote);
          window.HC_Components.showToast('Care note shared with all members!', 'success');
          this.render(container);
          return true;
        }
      });
    }
  };

  window.HC_CareCircleView = CareCircleView;
})(window);
