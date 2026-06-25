async function fetchWeatherAndCondition(site) {
  const section = document.getElementById('weather-loading');

  try {
    const [weatherRes, marineRes] = await Promise.all([
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${site.lat}&longitude=${site.lng}&current=temperature_2m,wind_speed_10m,weather_code&wind_speed_unit=ms`),
      fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${site.lat}&longitude=${site.lng}&current=sea_surface_temperature,wave_height,wave_period`)
    ]);

    const weather = await weatherRes.json();
    const marine = await marineRes.json();

    const airTemp = Math.round(weather.current.temperature_2m);
    const windSpeed = Math.round(weather.current.wind_speed_10m);
    const waterTemp = marine.current?.sea_surface_temperature != null
      ? Math.round(marine.current.sea_surface_temperature) : null;
    const waveHeight = marine.current?.wave_height?.toFixed(1) || null;

    let suitRec = '';
    const wt = waterTemp ?? site.avg_water_temp_c;
    if (wt >= 26) suitRec = '3mm 풀슈트 또는 스킨';
    else if (wt >= 22) suitRec = '5mm 풀슈트';
    else if (wt >= 16) suitRec = '7mm 풀슈트';
    else suitRec = '드라이슈트 필수';

    const signal = getDiveSignal(waterTemp ?? site.avg_water_temp_c, waveHeight, windSpeed, site);
    const currentMonth = new Date().getMonth() + 1;
    const inSeason = site.best_months.includes(currentMonth);

    const signalColors = { green: '#2ECC71', yellow: '#F1C40F', red: '#E74C3C' };
    const signalLabels = { green: '다이빙 최적', yellow: '주의 필요', red: '다이빙 비권장' };
    const signalEmoji = { green: '🟢', yellow: '🟡', red: '🔴' };

    section.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
        <div style="width:14px;height:14px;border-radius:50%;background:${signalColors[signal]};
                    box-shadow:0 0 10px ${signalColors[signal]};"></div>
        <span style="font-size:14px;font-weight:bold;color:${signalColors[signal]};">
          ${signalLabels[signal]} ${signalEmoji[signal]}
        </span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div style="text-align:center;">
          <div style="font-size:11px;color:#88BBFF;">기온</div>
          <div style="font-size:18px;font-weight:bold;">${airTemp}°C</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:11px;color:#5DADE2;">수온</div>
          <div style="font-size:18px;font-weight:bold;color:#5DADE2;">${waterTemp != null ? waterTemp + '°C' : 'N/A'}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:11px;color:#88BBFF;">파고</div>
          <div style="font-size:18px;font-weight:bold;">${waveHeight != null ? waveHeight + 'm' : 'N/A'}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:11px;color:#88BBFF;">풍속</div>
          <div style="font-size:18px;font-weight:bold;">${windSpeed}m/s</div>
        </div>
      </div>
      <div style="margin-top:10px;padding:8px;background:rgba(52,152,219,0.1);border-radius:6px;">
        <div style="font-size:11px;color:#88BBFF;">슈트 추천</div>
        <div style="font-size:13px;color:white;">${suitRec}</div>
      </div>
      <div style="margin-top:8px;font-size:12px;color:${inSeason ? '#2ECC71' : '#E74C3C'};">
        ${inSeason ? '✅ 현재 성수기' : '❌ 현재 비수기'}
      </div>
    `;
  } catch (err) {
    section.innerHTML = '<div style="font-size:12px;color:#888;">날씨 데이터를 불러올 수 없습니다.</div>';
  }
}

function getDiveSignal(waterTemp, waveHeight, windSpeed, site) {
  const wh = parseFloat(waveHeight);

  if (wh > 2.5 || windSpeed > 15) return 'red';
  if (waterTemp < 5) return 'red';

  if (wh > 1.5 || windSpeed > 10) return 'yellow';
  if (waterTemp < 10) return 'yellow';

  const currentMonth = new Date().getMonth() + 1;
  if (!site.best_months.includes(currentMonth)) return 'yellow';

  return 'green';
}
