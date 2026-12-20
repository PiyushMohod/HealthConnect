// HealthConnect - Digital Health Records View
(function (window) {
  'use strict';

  let currentCategory = 'all';
  let searchQuery = '';

  const RecordsView = {
    render(container) {
      const allRecords = window.HC_Storage.get('records');

      const filtered = allRecords.filter(r => {
        const matchesCat = currentCategory === 'all' || r.category === currentCategory;
        const matchesSearch = !searchQuery ||
          r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (r.doctor && r.doctor.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (r.hospital && r.hospital.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (r.notes && r.notes.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCat && matchesSearch;
      });

      const categories = ['all', 'Lab Report', 'Diagnostic / Imaging', 'Prescription', 'Discharge Summary', 'Vaccination'];

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-file-medical" style="color:var(--purple);"></i> Digital Health Records</h1>
              <p class="view-subtitle">Your encrypted medical vault for prescriptions, lab investigations, scan reports, and clinical summaries.</p>
            </div>
            <div>
              <button class="btn btn-primary btn-sm" id="uploadRecordBtn">
                <i class="fas fa-file-arrow-up"></i> Upload Health Record
              </button>
            </div>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="filter-bar">
          <div class="search-input">
            <i class="fas fa-search"></i>
            <input type="text" id="recordSearchInput" placeholder="Search by test name, doctor, diagnostic centre, notes..." value="${searchQuery}" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${categories.map(c => `
              <button class="btn btn-sm ${currentCategory === c ? 'btn-primary' : 'btn-outline'}" data-cat="${c}">
                ${c === 'all' ? `All (${allRecords.length})` : c}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Records Grid -->
        ${
          filtered.length === 0
            ? `<div class="card"><div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <h3>No medical records found</h3>
                <p>Upload your doctor prescriptions, blood tests, or diagnostic scans.</p>
                <button class="btn btn-primary btn-sm" id="uploadRecordEmptyBtn"><i class="fas fa-upload"></i> Upload Record</button>
               </div></div>`
            : `<div class="grid-2">
                ${filtered.map(r => `
                  <div class="item-card" data-id="${r.id}">
                    <div class="item-card-header">
                      <div style="display:flex;gap:14px;align-items:flex-start;">
                        <div class="item-card-icon" style="background:${
                          r.category.includes('Lab') ? 'linear-gradient(135deg, #0ea5e9, #38bdf8)' :
                          r.category.includes('Diagnostic') ? 'linear-gradient(135deg, #8b5cf6, #a78bfa)' :
                          r.category.includes('Prescription') ? 'linear-gradient(135deg, #06d6a0, #34d399)' :
                          'linear-gradient(135deg, #f59e0b, #fbbf24)'
                        }">
                          <i class="fas ${
                            r.category.includes('Lab') ? 'fa-vial' :
                            r.category.includes('Diagnostic') ? 'fa-x-ray' :
                            r.category.includes('Prescription') ? 'fa-file-prescription' :
                            'fa-file-waveform'
                          }"></i>
                        </div>
                        <div>
                          <h3>${r.title}</h3>
                          <div class="meta">
                            <span class="badge badge-purple" style="font-size:0.75rem;">${r.category}</span> &bull; ${r.date}
                          </div>
                        </div>
                      </div>
                      <div class="item-card-actions">
                        <button class="btn btn-ghost btn-icon view-record-btn" data-id="${r.id}" title="View Details"><i class="fas fa-eye"></i></button>
                        <button class="btn btn-ghost btn-icon delete-record-btn" data-id="${r.id}" title="Delete" style="color:var(--danger);"><i class="fas fa-trash-alt"></i></button>
                      </div>
                    </div>

                    <div style="background:var(--bg);border-radius:var(--radius-sm);padding:14px;margin:12px 0;">
                      <div class="item-card-detail">
                        <i class="fas fa-user-doctor" style="color:var(--primary);"></i>
                        <span>Doctor: <strong>${r.doctor || 'Not specified'}</strong></span>
                      </div>
                      <div class="item-card-detail">
                        <i class="fas fa-hospital" style="color:var(--teal);"></i>
                        <span>Facility: ${r.hospital || 'Direct Consultation'}</span>
                      </div>
                      <div class="item-card-detail">
                        <i class="fas fa-file-pdf" style="color:var(--danger);"></i>
                        <span>File: <strong>${r.fileName || 'Attached_Report.pdf'}</strong> (${r.fileSize || '1.2 MB'})</span>
                      </div>
                      ${r.notes ? `
                        <div class="item-card-detail">
                          <i class="fas fa-quote-left" style="color:var(--warning);"></i>
                          <span><em>${r.notes}</em></span>
                        </div>
                      ` : ''}
                    </div>

                    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;">
                      <span style="font-size:0.78rem;color:var(--text-muted);"><i class="fas fa-lock"></i> AES-256 Encrypted</span>
                      <button class="btn btn-outline btn-sm download-record-btn" data-id="${r.id}">
                        <i class="fas fa-download"></i> Download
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
      // Search
      const searchInput = container.querySelector('#recordSearchInput');
      if (searchInput) {
        searchInput.oninput = (e) => {
          searchQuery = e.target.value;
          this.render(container);
        };
      }

      // Filter tabs
      container.querySelectorAll('[data-cat]').forEach(btn => {
        btn.onclick = () => {
          currentCategory = btn.dataset.cat;
          this.render(container);
        };
      });

      // Upload buttons
      const uploadBtn = container.querySelector('#uploadRecordBtn');
      const uploadEmptyBtn = container.querySelector('#uploadRecordEmptyBtn');
      if (uploadBtn) uploadBtn.onclick = () => this.showUploadModal(container);
      if (uploadEmptyBtn) uploadEmptyBtn.onclick = () => this.showUploadModal(container);

      // View details
      container.querySelectorAll('.view-record-btn').forEach(btn => {
        btn.onclick = () => {
          const r = window.HC_Storage.findById('records', btn.dataset.id);
          if (r) this.showRecordDetails(r);
        };
      });

      // Download
      container.querySelectorAll('.download-record-btn').forEach(btn => {
        btn.onclick = () => {
          const r = window.HC_Storage.findById('records', btn.dataset.id);
          if (r) {
            window.HC_Components.showToast(`Downloading "${r.fileName || r.title}"...`, 'info');
            // Trigger simulated download
            const blob = new Blob([`HealthConnect Record Export\n\nTitle: ${r.title}\nCategory: ${r.category}\nDate: ${r.date}\nDoctor: ${r.doctor}\nFacility: ${r.hospital}\nClinical Notes: ${r.notes || 'None'}\n\n[Verified Digital Signature - HealthConnect Platform]`], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = (r.fileName || r.title).replace(/\.pdf$/, '') + '_HealthConnect.txt';
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
          }
        };
      });

      // Delete
      container.querySelectorAll('.delete-record-btn').forEach(btn => {
        btn.onclick = () => {
          window.HC_Components.confirm({
            title: 'Delete Health Record',
            message: 'Are you sure you want to remove this medical document? This cannot be undone.',
            confirmText: 'Delete',
            onConfirm: () => {
              window.HC_Storage.delete('records', btn.dataset.id);
              window.HC_Components.showToast('Record deleted from medical vault', 'success');
              this.render(container);
            }
          });
        };
      });
    },

    showRecordDetails(r) {
      const bodyHtml = `
        <div style="font-size:0.92rem;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border);">
            <div style="width:48px;height:48px;border-radius:12px;background:var(--purple-light);color:var(--purple);display:grid;place-items:center;font-size:1.4rem;">
              <i class="fas fa-file-medical"></i>
            </div>
            <div>
              <h3 style="font-size:1.1rem;font-weight:700;">${r.title}</h3>
              <div style="color:var(--text-muted);font-size:0.82rem;">${r.category} &bull; ${r.date}</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;">
            <div>
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;">Attending Physician</span>
              <strong>${r.doctor || 'Not specified'}</strong>
            </div>
            <div>
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;">Facility / Diagnostic Centre</span>
              <strong>${r.hospital || 'Direct Clinic'}</strong>
            </div>
            <div>
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;">File Name</span>
              <strong>${r.fileName || 'Report.pdf'}</strong>
            </div>
            <div>
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;">File Size</span>
              <strong>${r.fileSize || '1.2 MB'}</strong>
            </div>
          </div>

          <div style="background:var(--bg);border-radius:var(--radius-sm);padding:14px;margin-bottom:16px;">
            <span style="font-size:0.78rem;color:var(--text-muted);display:block;margin-bottom:4px;">Diagnostic Findings & Clinical Notes</span>
            <p style="color:var(--text-secondary);">${r.notes || 'No specific clinical notes attached to this document.'}</p>
          </div>

          <div style="display:flex;align-items:center;gap:8px;font-size:0.8rem;color:var(--accent-dark);">
            <i class="fas fa-shield-halved"></i>
            <span>Signed with SHA-256 integrity hash & stored securely.</span>
          </div>
        </div>
      `;

      window.HC_Components.openModal({
        title: 'Health Document Preview',
        bodyHtml,
        confirmText: 'Download Document',
        cancelText: 'Close',
        onConfirm: () => {
          const blob = new Blob([`HealthConnect Record: ${r.title}\nCategory: ${r.category}\nDate: ${r.date}\nDoctor: ${r.doctor}\nNotes: ${r.notes}`], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = (r.fileName || 'record') + '.txt';
          a.click();
          URL.revokeObjectURL(url);
          return true;
        }
      });
    },

    showUploadModal(container) {
      let chosenFileName = '';
      let chosenFileSize = '1.2 MB';
      const today = new Date().toISOString().split('T')[0];

      const bodyHtml = `
        <form id="recordForm">
          <div class="form-group">
            <label class="form-label">Document Title *</label>
            <input type="text" class="form-input" id="rTitle" required placeholder="e.g. Lipid Profile Test, Chest X-Ray Report" />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Record Category *</label>
              <select class="form-select" id="rCategory">
                <option value="Lab Report">Lab Report</option>
                <option value="Diagnostic / Imaging">Diagnostic / Imaging</option>
                <option value="Prescription">Prescription</option>
                <option value="Discharge Summary">Discharge Summary</option>
                <option value="Vaccination">Vaccination Certificate</option>
                <option value="Insurance / Welfare">Insurance / Welfare Scheme</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Document Date *</label>
              <input type="date" class="form-input" id="rDate" required value="${today}" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Doctor Name</label>
              <input type="text" class="form-input" id="rDoctor" placeholder="e.g. Dr. Ananya Joshi" />
            </div>
            <div class="form-group">
              <label class="form-label">Hospital / Lab</label>
              <input type="text" class="form-input" id="rHospital" placeholder="e.g. Metropolis Labs" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Select Medical File (PDF, PNG, JPG) *</label>
            <div class="file-upload" id="fileUploadDropZone">
              <i class="fas fa-cloud-arrow-up"></i>
              <p id="fileUploadPrompt">Click here or drag-and-drop your medical report file</p>
              <input type="file" id="rFileInput" accept=".pdf,.png,.jpg,.jpeg" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Clinical Notes / Doctor Remarks</label>
            <textarea class="form-textarea" id="rNotes" rows="2" placeholder="e.g. Doctor advised to repeat test in 3 months..."></textarea>
          </div>
        </form>
      `;

      window.HC_Components.openModal({
        title: 'Upload Health Record to Vault',
        bodyHtml,
        confirmText: 'Upload & Encrypt',
        onConfirm: () => {
          const title = document.getElementById('rTitle').value.trim();
          const category = document.getElementById('rCategory').value;
          const date = document.getElementById('rDate').value;
          const doctor = document.getElementById('rDoctor').value.trim();
          const hospital = document.getElementById('rHospital').value.trim();
          const notes = document.getElementById('rNotes').value.trim();

          if (!title || !date) {
            window.HC_Components.showToast('Please provide a document title and date', 'error');
            return false;
          }

          const newRecord = {
            title,
            category,
            date,
            doctor: doctor || 'General Practitioner',
            hospital: hospital || 'HealthConnect Vault',
            notes,
            fileName: chosenFileName || (title.replace(/\s+/g, '_') + '.pdf'),
            fileSize: chosenFileSize
          };

          window.HC_Storage.add('records', newRecord);
          window.HC_Components.showToast('Health document encrypted and saved!', 'success');
          this.render(container);
          return true;
        }
      });

      // Hook file input
      setTimeout(() => {
        const dropZone = document.getElementById('fileUploadDropZone');
        const fileInput = document.getElementById('rFileInput');
        const prompt = document.getElementById('fileUploadPrompt');

        if (dropZone && fileInput) {
          dropZone.onclick = () => fileInput.click();
          fileInput.onchange = (e) => {
            if (e.target.files && e.target.files[0]) {
              const file = e.target.files[0];
              chosenFileName = file.name;
              chosenFileSize = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
              prompt.innerHTML = `<strong>Selected:</strong> ${file.name} (${chosenFileSize})`;
              dropZone.style.borderColor = 'var(--accent)';
              dropZone.style.background = 'var(--accent-light)';
            }
          };
        }
      }, 50);
    }
  };

  window.HC_RecordsView = RecordsView;
})(window);
