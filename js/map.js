const map = L.map('map', {
  center: [20, 0],
  zoom: 3,
  minZoom: 2,
  maxZoom: 12,
  zoomControl: true,
});

L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}', {
  attribution: '© Esri, GEBCO, NOAA | Blue Wave Dive',
  maxZoom: 13,
}).addTo(map);

L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Reference/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 13,
  pane: 'overlayPane',
}).addTo(map);

const diffLabel = { 1: '입문', 2: '초급', 3: '중급', 4: '고급', 5: '전문' };
const monthNames = ['', '1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

function getDivingIcon(difficulty) {
  const colors = {
    1: '#2ECC71',
    2: '#27AE60',
    3: '#3498DB',
    4: '#E67E22',
    5: '#E74C3C',
  };
  const color = colors[difficulty] || '#3498DB';

  return L.divIcon({
    html: `<div style="
      background:${color};
      border:2px solid white;
      border-radius:50% 50% 50% 0;
      width:22px;height:22px;
      transform:rotate(-45deg);
      box-shadow:0 2px 6px rgba(0,0,0,0.4);
    "></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 22],
    className: ''
  });
}

let markers = [];

function addMarker(site) {
  const marker = L.marker([site.lat, site.lng], {
    icon: getDivingIcon(site.difficulty)
  }).addTo(map);

  marker.bindTooltip(`#${site.rank} ${site.name}`, {
    permanent: false,
    direction: 'right',
    className: 'dive-label'
  });

  marker.on('click', () => openPopup(site));
  markers.push(marker);
}

function renderSites(sitesToRender) {
  markers.forEach(m => map.removeLayer(m));
  markers = [];
  sitesToRender.forEach(site => addMarker(site));
}

function getFilteredSites() {
  const diff = document.getElementById('filter-difficulty').value;
  const region = document.getElementById('filter-region').value;
  const seasonOnly = document.getElementById('filter-season').checked;
  const currentMonth = new Date().getMonth() + 1;

  return DIVE_SITES.filter(site => {
    if (diff && site.difficulty !== parseInt(diff)) return false;
    if (region && site.region !== region) return false;
    if (seasonOnly && !site.best_months.includes(currentMonth)) return false;
    return true;
  });
}

document.getElementById('filter-difficulty').addEventListener('change', () => renderSites(getFilteredSites()));
document.getElementById('filter-region').addEventListener('change', () => renderSites(getFilteredSites()));
document.getElementById('filter-season').addEventListener('change', () => renderSites(getFilteredSites()));

function openPopup(site) {
  const panel = document.getElementById('site-panel');
  const content = document.getElementById('panel-content');

  content.innerHTML = `
    <div style="margin-bottom:4px;font-size:11px;color:#88BBFF;">
      #${site.rank} · ${site.location}
    </div>
    <h2 style="font-size:20px;margin-bottom:8px;color:white;">
      ${site.name}
    </h2>
    <span class="difficulty-badge diff-${site.difficulty}">
      ● ${diffLabel[site.difficulty]}
    </span>

    <div style="margin:12px 0;padding:10px;background:rgba(255,255,255,0.05);border-radius:8px;">
      <div style="font-size:12px;color:#88BBFF;margin-bottom:4px;">난이도 요건</div>
      <div style="font-size:13px;">최소 ${site.min_logs > 0 ? site.min_logs + '회 이상' : '제한 없음'}</div>
      ${site.special_experience !== '없음'
        ? `<div style="color:#FF8855;font-size:12px;margin-top:4px;">⚠ ${site.special_experience}</div>` : ''}
    </div>

    <div style="display:flex;gap:8px;margin-bottom:12px;">
      <div style="flex:1;padding:10px;background:rgba(52,152,219,0.15);border-radius:8px;text-align:center;">
        <div style="font-size:24px;font-weight:bold;color:#5DADE2;">
          ${site.avg_water_temp_c}°C
        </div>
        <div style="font-size:11px;color:#88BBFF;">연평균 수온</div>
        <div style="font-size:12px;color:white;margin-top:2px;">
          ${site.wetsuit_mm > 0 ? site.wetsuit_mm + 'mm 슈트' : '드라이슈트'}
        </div>
      </div>
    </div>

    <div style="margin-bottom:12px;padding:10px;background:rgba(255,255,255,0.05);border-radius:8px;">
      <div style="font-size:12px;color:#88BBFF;margin-bottom:4px;">🗓 최적 시즌</div>
      <div style="font-size:13px;color:white;">
        ${site.best_months.map(m => monthNames[m]).join(' · ')}
      </div>
    </div>

    <div style="margin-bottom:12px;padding:10px;background:rgba(255,255,255,0.05);border-radius:8px;">
      <div style="font-size:12px;color:#88BBFF;margin-bottom:6px;">🐠 주요 생물</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px;">
        ${site.notable_species.map(s =>
          `<span style="background:rgba(52,152,219,0.25);border:1px solid rgba(52,152,219,0.4);border-radius:4px;padding:2px 6px;font-size:11px;">${s}</span>`
        ).join('')}
      </div>
    </div>

    <div style="font-style:italic;font-size:13px;color:#AACCFF;line-height:1.5;margin-bottom:12px;">
      ${site.description}
    </div>

    <div id="weather-section" style="padding:10px;background:rgba(255,255,255,0.05);border-radius:8px;">
      <div style="font-size:12px;color:#88BBFF;margin-bottom:6px;">🌤 현재 상태</div>
      <div id="weather-loading" style="font-size:12px;color:#666;">날씨 불러오는 중...</div>
    </div>
  `;

  panel.classList.remove('hidden');
  fetchWeatherAndCondition(site);
}

document.getElementById('close-panel').addEventListener('click', () => {
  document.getElementById('site-panel').classList.add('hidden');
});

renderSites(DIVE_SITES);
