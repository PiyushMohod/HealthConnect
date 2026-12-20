// HealthConnect - Healthcare Facility Finder (Leaflet.js + OpenStreetMap)
(function (window) {
  'use strict';

  let currentTypeFilter = 'all';
  let searchQuery = '';
  let mapInstance = null;
  let markersLayer = null;

  const FacilitiesView = {
    render(container) {
      const allFacilities = window.HC_Storage.get('facilities');

      const filtered = allFacilities.filter(f => {
        const matchesType = currentTypeFilter === 'all' || 
          (currentTypeFilter === 'emergency' ? f.emergencyAvailable : f.type === currentTypeFilter);
        const matchesSearch = !searchQuery ||
          f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          f.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
          f.type.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesSearch;
      });

      const types = [
        { id: 'all', label: `All Facilities (${allFacilities.length})` },
        { id: 'Hospital', label: 'Hospitals' },
        { id: 'Clinic', label: 'Clinics' },
        { id: 'Pharmacy', label: 'Pharmacies (24/7)' },
        { id: 'Blood Bank', label: 'Blood Banks' },
        { id: 'emergency', label: '🚨 Emergency Only' }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div class="view-header-row">
            <div>
              <h1 class="view-title"><i class="fas fa-map-location-dot" style="color:var(--warning);"></i> Healthcare Facility Finder</h1>
              <p class="view-subtitle">Locate verified hospitals, 24/7 pharmacies, diagnostic centers, and blood banks near your live location.</p>
            </div>
            <div>
              <button class="btn btn-outline btn-sm" id="locateUserBtn">
                <i class="fas fa-crosshairs" style="color:var(--primary);"></i> Use My Live Location
              </button>
            </div>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="filter-bar">
          <div class="search-input">
            <i class="fas fa-search"></i>
            <input type="text" id="facSearchInput" placeholder="Search by hospital name, area, specialty..." value="${searchQuery}" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${types.map(t => `
              <button class="btn btn-sm ${currentTypeFilter === t.id ? 'btn-primary' : 'btn-outline'}" data-type="${t.id}">
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Leaflet Map Container -->
        <div class="map-wrapper" style="position:relative;">
          <div id="facilitiesMap" style="width:100%;height:100%;"></div>
        </div>

        <!-- Facilities Cards Grid -->
        <h3 style="font-size:1.1rem;font-weight:700;margin:24px 0 16px;">
          <i class="fas fa-hospital" style="color:var(--primary);margin-right:8px;"></i>
          Available Facilities (${filtered.length})
        </h3>

        ${
          filtered.length === 0
            ? `<div class="card"><div class="empty-state">
                <i class="fas fa-hospital-user"></i>
                <h3>No facilities found</h3>
                <p>Try searching for a different area or clear the filter.</p>
               </div></div>`
            : `<div class="facility-list">
                ${filtered.map(f => `
                  <div class="card item-card" data-fac-id="${f.id}">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
                      <div>
                        <span class="badge ${
                          f.type === 'Hospital' ? 'badge-info' :
                          f.type === 'Pharmacy' ? 'badge-success' :
                          f.type === 'Blood Bank' ? 'badge-danger' : 'badge-purple'
                        }" style="font-size:0.75rem;">${f.type}</span>
                        <h4 style="font-size:1rem;font-weight:700;margin-top:6px;">${f.name}</h4>
                      </div>
                      <div style="display:flex;align-items:center;gap:4px;font-size:0.85rem;font-weight:700;color:#eab308;background:#fef9c3;padding:2px 8px;border-radius:6px;">
                        <i class="fas fa-star"></i> ${f.rating}
                      </div>
                    </div>

                    <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:12px;">
                      <i class="fas fa-location-dot" style="margin-right:4px;color:var(--danger);"></i> ${f.address}
                    </p>

                    <div style="background:var(--bg);padding:10px 14px;border-radius:var(--radius-sm);font-size:0.82rem;margin-bottom:14px;">
                      <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                        <span><i class="far fa-clock"></i> ${f.hours}</span>
                        <span style="font-weight:600;color:var(--primary);">${f.distance || 'Near you'}</span>
                      </div>
                      ${f.emergencyAvailable ? `
                        <div style="color:var(--danger);font-weight:600;margin-top:4px;">
                          <i class="fas fa-shield-virus"></i> 24x7 Emergency & Trauma Care Available
                        </div>
                      ` : ''}
                    </div>

                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <button class="btn btn-outline btn-sm fly-to-fac-btn" data-lat="${f.lat}" data-lng="${f.lng}" data-name="${f.name}">
                        <i class="fas fa-eye"></i> View on Map
                      </button>
                      <a href="tel:${f.phone}" class="btn btn-outline btn-sm" style="color:var(--accent-dark);">
                        <i class="fas fa-phone"></i> Call
                      </a>
                      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.name + ' ' + f.address)}" target="_blank" class="btn btn-primary btn-sm">
                        <i class="fas fa-diamond-turn-right"></i> Directions
                      </a>
                    </div>
                  </div>
                `).join('')}
              </div>`
        }
      `;

      this.initMap(filtered);
      this.bindEvents(container, filtered);
    },

    initMap(facilities) {
      setTimeout(() => {
        const mapContainer = document.getElementById('facilitiesMap');
        if (!mapContainer || !window.L) return;

        if (mapInstance) {
          mapInstance.remove();
          mapInstance = null;
        }

        const centerLat = facilities.length > 0 ? facilities[0].lat : 18.5204;
        const centerLng = facilities.length > 0 ? facilities[0].lng : 73.8567;

        mapInstance = window.L.map('facilitiesMap').setView([centerLat, centerLng], 13);

        window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(mapInstance);

        markersLayer = window.L.layerGroup().addTo(mapInstance);

        this.renderMarkers(facilities);
      }, 80);
    },

    renderMarkers(facilities) {
      if (!markersLayer || !window.L) return;
      markersLayer.clearLayers();

      facilities.forEach(f => {
        let markerColor = '#0ea5e9';
        let iconSymbol = 'fa-hospital';

        if (f.type === 'Pharmacy') {
          markerColor = '#06d6a0';
          iconSymbol = 'fa-prescription-bottle-medical';
        } else if (f.type === 'Blood Bank') {
          markerColor = '#ef4444';
          iconSymbol = 'fa-droplet';
        } else if (f.type === 'Clinic') {
          markerColor = '#8b5cf6';
          iconSymbol = 'fa-stethoscope';
        }

        const customIcon = window.L.divIcon({
          className: 'custom-map-marker',
          html: `
            <div style="background:${markerColor};width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff;box-shadow:0 3px 10px rgba(0,0,0,0.3);border:2px solid #fff;">
              <i class="fas ${iconSymbol}" style="font-size:14px;"></i>
            </div>
          `,
          iconSize: [34, 34],
          iconAnchor: [17, 17]
        });

        const popupContent = `
          <div style="font-family:'Inter',sans-serif;min-width:200px;">
            <div style="font-weight:700;font-size:0.95rem;margin-bottom:2px;">${f.name}</div>
            <div style="font-size:0.75rem;color:#0ea5e9;font-weight:600;margin-bottom:6px;">${f.type} &bull; Rating: ⭐ ${f.rating}</div>
            <div style="font-size:0.8rem;color:#475569;margin-bottom:6px;"><i class="fas fa-location-dot"></i> ${f.address}</div>
            <div style="font-size:0.8rem;color:#1e293b;margin-bottom:8px;"><i class="far fa-clock"></i> ${f.hours}</div>
            <div style="display:flex;gap:6px;">
              <a href="tel:${f.phone}" style="padding:4px 8px;background:#e0f2fe;color:#0284c7;border-radius:4px;font-size:0.75rem;text-decoration:none;font-weight:600;">Call</a>
              <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.name + ' ' + f.address)}" target="_blank" style="padding:4px 8px;background:#0ea5e9;color:#fff;border-radius:4px;font-size:0.75rem;text-decoration:none;font-weight:600;">Get Directions</a>
            </div>
          </div>
        `;

        const marker = window.L.marker([f.lat, f.lng], { icon: customIcon }).bindPopup(popupContent);
        markersLayer.addLayer(marker);
      });
    },

    bindEvents(container, facilities) {
      // Search
      const searchInput = container.querySelector('#facSearchInput');
      if (searchInput) {
        searchInput.oninput = (e) => {
          searchQuery = e.target.value;
          this.render(container);
        };
      }

      // Filter buttons
      container.querySelectorAll('[data-type]').forEach(btn => {
        btn.onclick = () => {
          currentTypeFilter = btn.dataset.type;
          this.render(container);
        };
      });

      // Fly to facility on map
      container.querySelectorAll('.fly-to-fac-btn').forEach(btn => {
        btn.onclick = () => {
          const lat = parseFloat(btn.dataset.lat);
          const lng = parseFloat(btn.dataset.lng);
          if (mapInstance && !isNaN(lat) && !isNaN(lng)) {
            mapInstance.flyTo([lat, lng], 16, { duration: 1.2 });
            window.scrollTo({ top: 180, behavior: 'smooth' });
          }
        };
      });

      // Live location button
      const locateBtn = container.querySelector('#locateUserBtn');
      if (locateBtn) {
        locateBtn.onclick = () => {
          if ('geolocation' in navigator) {
            locateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Locating...';
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                locateBtn.innerHTML = '<i class="fas fa-check"></i> Located!';
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;

                if (mapInstance && window.L) {
                  mapInstance.flyTo([lat, lng], 14);
                  const userMarker = window.L.marker([lat, lng], {
                    icon: window.L.divIcon({
                      className: 'user-loc-marker',
                      html: '<div style="background:#ef4444;width:20px;height:20px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 6px rgba(239,68,68,0.4);"></div>',
                      iconSize: [20, 20],
                      iconAnchor: [10, 10]
                    })
                  }).bindPopup('<strong>You are here!</strong><br>Showing facilities nearby.').addTo(mapInstance).openPopup();
                }
                window.HC_Components.showToast('Location updated successfully!', 'success');
              },
              (err) => {
                locateBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Use My Live Location';
                window.HC_Components.showToast('Could not access location: ' + err.message, 'error');
              }
            );
          } else {
            window.HC_Components.showToast('Geolocation is not supported by your browser.', 'error');
          }
        };
      }
    }
  };

  window.HC_FacilitiesView = FacilitiesView;
})(window);
