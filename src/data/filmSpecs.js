// Keep source headings (including capitalization) and column order for display.
export function filmFromRow(row) {
  const film = { brand: '', series: '', model: '', warranty: '', specs: {} };
  for (const [index, [heading, rawValue]] of Object.entries(row).entries()) {
    const value = String(rawValue ?? '').trim();
    const field = heading.trim().toLowerCase();
    if (index === 9) {
      film.warranty = value;
    } else if (['brand', 'series', 'model'].includes(field)) {
      film[field] = value;
    } else if (heading.trim() && value) {
      film.specs[heading] = value;
    }
  }
  return film;
}

export function displaySpecs(specs = {}) {
  return Object.entries(specs)
    .filter(([label, value]) => (
      !/warranty|รับประกัน/i.test(label)
      && String(value ?? '').trim()
      && String(value).trim() !== '00'
    ))
    .map(([label, value]) => ({ label, value: String(value).trim() }));
}

export function specSuffix({ label, value }) {
  const hasNonPercentageUnits = /shgc|shading coefficient|\bsc\b|สัมประสิทธิ์การลดความร้อน|thickness|construction|strength|resistance|\((?:psi|lbs|lbs\/inch|gr\/inch|°c)\)|ความหนา|โครงสร้าง|ความต้านแรง|แรงที่ทำให้ขาด|แรงลอก|ความทนต่อการขัดถู/i.test(label);
  return !hasNonPercentageUnits && /\d$/.test(value.trim()) ? '%' : '';
}

export function metricKey(specs, metric) {
  return Object.keys(specs || {}).find(key => {
    const normalized = key.trim().toLowerCase();
    return normalized === metric || normalized.includes(`(${metric})`);
  }) || metric;
}

export function hasFilmIdentity(film) {
  return [film.brand, film.series, film.model].some(value => String(value ?? "").trim());
}

export function filmLabel(film) {
  return [film.brand, film.model].filter(value => String(value ?? "").trim()).join(" - ");
}
