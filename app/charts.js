// Chart SVG murni dari data — tanpa library, tanpa network.
export function barChart(items, opts = {}) {
  const w = opts.width || 560, h = opts.height || 240, pad = 34;
  const max = Math.max(...items.map((i) => i.value), 1);
  const bw = (w - pad * 2) / items.length;
  const bars = items.map((it, i) => {
    const bh = Math.max(2, ((h - pad - 26) * it.value) / max);
    const x = pad + i * bw + bw * 0.14;
    const y = h - 26 - bh;
    const color = it.over ? '#b3372a' : it.color || '#2e6b3e';
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.72).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`
      + `<text x="${(x + bw * 0.36).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="10" fill="#22301f">${it.short}</text>`
      + `<text x="${(x + bw * 0.36).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10" fill="#5d6b58">${it.label}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Diagram batang">${bars}</svg>`;
}

export function donutChart(parts, opts = {}) {
  const size = opts.size || 220, r = 80, cx = size / 2, cy = size / 2;
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  let a0 = -Math.PI / 2;
  const arcs = parts.map((p) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    a0 = a1;
    return `<path d="${d}" fill="none" stroke="${p.color}" stroke-width="34"/>`;
  }).join('');
  const legend = parts.map((p) => `<span class="pill"><span style="color:${p.color}">●</span> ${p.label} ${p.pct}</span>`).join('');
  return `<div style="text-align:center"><svg class="chart" style="max-width:${size}px;margin:0 auto" viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram donat">${arcs}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e4d2a">${opts.center || ''}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5d6b58">${opts.centerSub || ''}</text></svg><div class="legend">${legend}</div></div>`;
}

export function lineChart(points, opts = {}) {
  const w = opts.width || 560, h = opts.height || 240, padL = 46, padB = 28, padT = 14;
  const all = points.flatMap((p) => p.values);
  const max = Math.max(...all) * 1.05, min = Math.min(...all) * 0.92;
  const x = (i) => padL + (i * (w - padL - 14)) / (points.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (h - padT - padB);
  const series = points.map((p) => {
    const d = p.values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    const dots = p.values.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="${p.color}"/>`).join('');
    return `<path d="${d}" fill="none" stroke="${p.color}" stroke-width="2.5"/>${dots}`;
  }).join('');
  const labels = points[0].values.map((_, i) => `<text x="${x(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#5d6b58">${points[0].labels[i]}</text>`).join('');
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const yy = padT + f * (h - padT - padB);
    return `<line x1="${padL}" y1="${yy}" x2="${w - 14}" y2="${yy}" stroke="#e5dfc9" stroke-width="1"/>`;
  }).join('');
  const legend = points.map((p) => `<span class="pill"><span style="color:${p.color}">●</span> ${p.label}</span>`).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik garis tren">${grid}${series}${labels}</svg><div class="legend">${legend}</div>`;
}
