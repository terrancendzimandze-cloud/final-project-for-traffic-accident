//  Taichung Incident Monitor — Main Logic
//  Requires: Leaflet.js, cameras.js


// ── Map Setup ────────────────────────────────────────────────
const map = L.map('map', {
  center: [24.1477, 120.6736],
  zoom: 13,
  zoomControl: true
});

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// ── App State ─────────────────────────────────────────────────
let incidents    = [];   // all reported incidents
let pendingLatLng = null; // coordinates of the pending map click
let selectedType  = null; // incident type chosen in modal
let activeFilter  = 'All';
let tempMarker    = null; // preview marker before submission

// ── Incident Type Config ──────────────────────────────────────
const typeConfig = {
  Collision:   { color: '#ff3b5c', emoji: '🚗' },
  Flood:       { color: '#4499ff', emoji: '🌊' },
  Fire:        { color: '#ff6b35', emoji: '🔥' },
  Obstruction: { color: '#ffd600', emoji: '⚠️' },
  Other:       { color: '#4a6080', emoji: '📍' },
};

// ── Create Custom Map Icon ────────────────────────────────────
function makeIcon(type) {
  const cfg = typeConfig[type] || typeConfig.Other;
  return L.divIcon({
    className: '',
    html: `
      <div style="
        background: ${cfg.color};
        width: 36px; height: 36px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 2px solid rgba(255,255,255,0.3);
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 0 12px ${cfg.color}88;
      ">
        <span style="transform: rotate(45deg); font-size: 16px">${cfg.emoji}</span>
      </div>`,
    iconSize:    [36, 36],
    iconAnchor:  [18, 36],
    popupAnchor: [0, -38]
  });
}

// ── Distance Calculator (Haversine formula) ───────────────────
function getDistanceKm(lat1, lng1, lat2, lng2) {
  const R    = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a    = Math.sin(dLat / 2) ** 2 +
               Math.cos(lat1 * Math.PI / 180) *
               Math.cos(lat2 * Math.PI / 180) *
               Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Find the nearest camera within 1km of a coordinate
function findNearestCamera(lat, lng) {
  let nearest = null;
  let minDist = Infinity;

  cameras.forEach(cam => {
    const d = getDistanceKm(lat, lng, cam.lat, cam.lng);
    if (d < minDist) { minDist = d; nearest = cam; }
  });

  return minDist < 1.0 ? nearest : null; // threshold: 1km
}

// ── Map Click → Open Modal ────────────────────────────────────
map.on('click', function(e) {
  pendingLatLng = e.latlng;
  selectedType  = null;

  // Show a temporary preview dot
  if (tempMarker) map.removeLayer(tempMarker);
  tempMarker = L.circleMarker(e.latlng, {
    radius: 8, color: '#00d4ff', fillColor: '#00d4ff',
    fillOpacity: 0.4, weight: 2
  }).addTo(map);

  // Populate modal
  document.getElementById('modal-coords').textContent =
    `LAT ${e.latlng.lat.toFixed(5)}  LNG ${e.latlng.lng.toFixed(5)}`;
  document.getElementById('incident-desc').value = '';
  document.querySelectorAll('.type-btn').forEach(b => b.className = 'type-btn');

  document.getElementById('modal').classList.add('open');
});

// ── Incident Type Buttons ─────────────────────────────────────
document.querySelectorAll('.type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedType = btn.dataset.type;
    document.querySelectorAll('.type-btn').forEach(b => b.className = 'type-btn');
    btn.className = `type-btn selected-${selectedType}`;
  });
});

// ── Submit Report ─────────────────────────────────────────────
document.getElementById('btn-submit').addEventListener('click', () => {
  const desc = document.getElementById('incident-desc').value.trim();

  if (!selectedType) { alert('Please select an incident type.'); return; }
  if (!desc)         { alert('Please describe the incident.');   return; }

  // Remove preview marker
  if (tempMarker) { map.removeLayer(tempMarker); tempMarker = null; }

  const incident = {
    id:     Date.now(),
    type:   selectedType,
    desc,
    lat:    pendingLatLng.lat,
    lng:    pendingLatLng.lng,
    time:   new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    camera: findNearestCamera(pendingLatLng.lat, pendingLatLng.lng)
  };

  incidents.unshift(incident);
  addMarker(incident);
  renderList();
  updateStats();
  closeModal();
});

// ── Cancel Report ─────────────────────────────────────────────
document.getElementById('btn-cancel').addEventListener('click', () => {
  if (tempMarker) { map.removeLayer(tempMarker); tempMarker = null; }
  closeModal();
});

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

// ── Add Marker to Map ─────────────────────────────────────────
function addMarker(incident) {
  const marker = L.marker([incident.lat, incident.lng], {
    icon: makeIcon(incident.type)
  }).addTo(map);

  incident.marker = marker; // store reference for later

  const cfg    = typeConfig[incident.type];
  const camBtn = incident.camera
    ? `<button class="popup-cam-btn" onclick="showCamera('${incident.camera.id}')">📹 View Nearest Camera</button>`
    : `<div class="popup-no-cam">No camera within 1km</div>`;

  marker.bindPopup(`
    <div class="popup-type type-${incident.type}">${cfg.emoji} ${incident.type.toUpperCase()}</div>
    <div class="popup-desc">${incident.desc}</div>
    <div class="popup-meta">Reported at ${incident.time}</div>
    ${camBtn}
  `);
}

// ── Render Sidebar List ───────────────────────────────────────
function renderList() {
  const list     = document.getElementById('incident-list');
  const filtered = activeFilter === 'All'
    ? incidents
    : incidents.filter(i => i.type === activeFilter);

  if (filtered.length === 0) {
    const label = activeFilter === 'All' ? '' : activeFilter + ' ';
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📍</div>
        No ${label}incidents reported yet
      </div>`;
    document.getElementById('log-count').textContent = '0';
    return;
  }

  list.innerHTML = filtered.map(i => `
    <div class="incident-item ${i.type}" onclick="focusIncident(${i.id})">
      <div class="incident-type-label type-${i.type}">${typeConfig[i.type].emoji} ${i.type}</div>
      <div class="incident-desc">${i.desc}</div>
      <div class="incident-meta">${i.time} · ${i.lat.toFixed(4)}, ${i.lng.toFixed(4)}</div>
    </div>
  `).join('');

  document.getElementById('log-count').textContent = filtered.length;
}

// ── Focus Incident on Map ─────────────────────────────────────
function focusIncident(id) {
  const inc = incidents.find(i => i.id === id);
  if (!inc) return;
  map.setView([inc.lat, inc.lng], 15, { animate: true });
  inc.marker.openPopup();
}

// ── Show Camera Feed ──────────────────────────────────────────
function showCamera(camId) {
  const cam = cameras.find(c => c.id === camId);
  if (!cam) return;
  document.getElementById('camera-feed').src  = cam.url;
  document.getElementById('camera-name').textContent = cam.name;
  document.getElementById('camera-panel').classList.add('open');
}

document.getElementById('camera-close').addEventListener('click', () => {
  document.getElementById('camera-panel').classList.remove('open');
  document.getElementById('camera-feed').src = '';
});

// ── Filter Buttons ────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.type;

    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Show or hide markers based on filter
    incidents.forEach(i => {
      if (activeFilter === 'All' || i.type === activeFilter) {
        map.addLayer(i.marker);
      } else {
        map.removeLayer(i.marker);
      }
    });

    renderList();
  });
});

// ── Update Header Stats ───────────────────────────────────────
function updateStats() {
  document.getElementById('stat-total').textContent     = incidents.length;
  document.getElementById('stat-collision').textContent = incidents.filter(i => i.type === 'Collision').length;
  document.getElementById('stat-other').textContent     = incidents.filter(i => i.type !== 'Collision').length;
}
