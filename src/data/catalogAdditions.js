const scotchcalUsesVersion = '3m-catalog-36-models-2026-11-21-scotchcal-uses';
export const catalogAdditionsVersion = 'american-king-ultra-uv400';
export const catalogAdditionsStorageKey = 'filmDatabaseCatalogAdditions';

const identity = film => [film.brand, film.model]
  .map(value => String(value ?? '').replace(/[\s-]+/g, '').toLowerCase()).join('\u0000');

// Source: user-provided 3M Ceramic-X brochure, specifications on 6 mm clear glass.
// Thickness is not stated in the brochure and is intentionally omitted.
const ceramicX = [
  ['5', '82.0%', '99.9%', '8.7%', '4.6%', '61.8%', '90.2%'],
  ['15', '74.0%', '99.7%', '17.3%', '4.7%', '57.7%', '80.5%'],
  ['35', '73.0%', '98.6%', '32.2%', '4.9%', '53.4%', '63.8%'],
].map(([model, irr, uvr, vlt, reflection, tser, glare]) => ({
  brand: '3M',
  series: 'Ceramic-X',
  model: `Ceramic-X ${model}`,
  warranty: '7',
  specs: {
    'Infrared Rejected (IRR)': irr,
    'UV Rejection (UVR)': uvr,
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': reflection,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Reflected (INT)': reflection,
    'Glare Reduction': glare,
  },
}));

// Source: user-provided 3M Ceramic Series (CA), July 2024 brochure.
// IRR and film thickness are not specified. All values use 6 mm clear glass.
const ceramicCA = [
  ['15', '0.41', '19%', '5%', '59%', '99.8%', 'Dark Bluish Black'],
  ['25', '0.43', '31%', '5%', '57%', '99.7%', 'Dark Bluish Black'],
  ['35', '0.45', '37%', '6%', '55%', '99.8%', 'Light Bluish Black'],
  ['45', '0.48', '45%', '6%', '52%', '99.8%', 'Light Bluish Black'],
  ['60', '0.53', '62%', '7%', '48%', '99.7%', 'Light Bluish Black'],
  ['80', '0.57', '77%', '8%', '43%', '99.6%', 'Light Bluish Black'],
].map(([model, shgc, vlt, reflection, tser, uvr, color]) => ({
  brand: '3M',
  series: 'Ceramic Series (CA)',
  model: `CA ${model}`,
  warranty: '8',
  specs: {
    'Solar Heat Gain Coefficient (SHGC)': shgc,
    'UV Rejection (UVR)': uvr,
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': reflection,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Reflected (INT)': reflection,
    'Color': color,
  },
}));

// Source: user-provided 3M-Ceramic (CM IR).jpg, values on 6 mm clear glass.
const ceramicIR = [
  ['5', '0.36', '6.4%', '4.8%', '4.8%', '95%', '63.9%', '99.9%', 'Dark Bluish Black'],
  ['15', '0.40', '19.5%', '4.9%', '5.1%', '90%', '59.6%', '99.8%', 'Dark Bluish Black'],
  ['25', '0.42', '30.8%', '5.3%', '5.4%', '90%', '57.5%', '99.7%', 'Dark Bluish Black'],
  ['35', '0.47', '45.3%', '5.9%', '6%', '85%', '52.2%', '99.6%', 'Light Bluish Black'],
  ['50', '0.52', '63.9%', '7.1%', '7%', '84%', '47.5%', '99.5%', 'Light Bluish Black'],
  ['70', '0.58', '78.2%', '8.2%', '8%', '78%', '41.6%', '99.2%', 'Light Bluish Black'],
].map(([model, shgc, vlt, ext, int, irr, tser, uvr, color]) => ({
  brand: '3M', series: 'Ceramic IR', model: `CM-IR ${model}`, warranty: '8',
  specs: {
    'Solar Heat Gain Coefficient (SHGC)': shgc,
    'Infrared Rejected (IRR)': irr,
    'UV Rejection (UVR)': uvr,
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': ext,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Reflected (INT)': int,
    'Color': color,
  },
}));

// Source: user-provided 3M-BC.jpg. No IRR or film thickness is given.
const reflective = [
  ['P18ARL', '0.23', '17%', '56%', '58%', '77%', 'Silver'],
  ['BC 10', '0.28', '10%', '22%', '18%', '72%', 'Dark Reflective'],
  ['BC 20', '0.32', '17%', '20%', '25%', '68%', 'Dark Reflective'],
  ['BC 35', '0.47', '36%', '13%', '11%', '53%', 'Light Reflective'],
  ['BC 40', '0.53', '42%', '8%', '9%', '47%', 'Light Reflective'],
].map(([model, shgc, vlt, ext, int, tser, color]) => ({
  brand: '3M', series: 'Reflective', model, warranty: '7',
  specs: {
    'Solar Heat Gain Coefficient (SHGC)': shgc,
    'UV Rejection (UVR)': '99%',
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': ext,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Reflected (INT)': int,
    'Color': color,
  },
}));

// Source: user-provided 3M-PR.jpg. Keep the 60-degree TSER separate from TSER.
const prestige = [
  ['70', '0.51', '69%', '8%', '8%', '49%', '59%', 'Bluish'],
  ['50', '0.44', '51%', '8%', '7%', '56%', '63%', 'Dark Smoke'],
  ['40', '0.41', '40%', '7%', '7%', '60%', '66%', 'Dark Smoke'],
  ['20', '0.38', '21%', '6%', '5%', '62%', '65%', 'Dark Smoke'],
].map(([model, shgc, vlt, ext, int, tser, tser60, color]) => ({
  brand: '3M', series: 'Prestige', model: `PR ${model}`, warranty: '10',
  specs: {
    'Solar Heat Gain Coefficient (SHGC)': shgc,
    'Infrared Rejected (IRR)': '97%',
    'UV Rejection (UVR)': '99.9%',
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': ext,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Reflected (INT)': int,
    'Total Solar Energy Rejected at 60°': tser60,
    'Color': color,
  },
}));

// Source: user-provided 3M-PRex.png, specifications on 6 mm clear glass.
// The brochure gives IRR as a series-wide maximum.
const prestigeExterior = [
  ['70', '0.48', '71%', '7%', '7%', '52%', 'Bluish'],
  ['50', '0.42', '51%', '6%', '6%', '58%', 'Dark Smoke'],
  ['40', '0.39', '42%', '5%', '6%', '61%', 'Dark Smoke'],
  ['20', '0.34', '21%', '5%', '5%', '66%', 'Dark Smoke'],
].map(([model, shgc, vlt, ext, int, tser, color]) => ({
  brand: '3M', series: 'Prestige Exterior', model: `PR${model}EX`,
  warranty: '7 ปี (ภายนอก) / 12 ปี (ภายใน)',
  specs: {
    'Solar Heat Gain Coefficient (SHGC)': shgc,
    'Infrared Rejected (IRR)': 'สูงสุด 97%',
    'UV Rejection (UVR)': '99.90%',
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': ext,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Reflected (INT)': int,
    'Color': color,
  },
}));

// Source: GOODFILM 3M-NV.jpg, specifications on 6 mm clear glass.
const nightVision = [
  ['15', '0.28', '13%', '35%', '9%', '72%', 'Dark Smoke'],
  ['25', '0.37', '24%', '24%', '9%', '63%', 'Dark Smoke'],
  ['35', '0.46', '33%', '14%', '7%', '54%', 'Light Smoke'],
].map(([model, shgc, vlt, ext, int, tser, color]) => ({
  brand: '3M', series: 'Night Vision', model: `NV${model}`, warranty: '10',
  specs: {
    'Solar Heat Gain Coefficient (SHGC)': shgc,
    'UV Rejection (UVR)': '99.9%',
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': ext,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Reflected (INT)': int,
    'Color': color,
  },
}));

// Source: user-provided Obsidian comparison table. The reflection value applies to both sides.
const obsidian = [
  ['5', '0.45', '8%', '5%', '44%'],
  ['15', '0.5', '19%', '5%', '40%'],
  ['25', '0.54', '27%', '6%', '38%'],
  ['35', '0.59', '39%', '6%', '35%'],
].map(([model, shadingCoefficient, vlt, reflection, tser]) => ({
  brand: '3M', series: 'Obsidian', model: `OB${model}`,
  specs: {
    'Shading Coefficient (SC)': shadingCoefficient,
    'Visible Light Transmittance (VLT)': vlt,
    'Visible Light Reflected (EXT)': reflection,
    'Visible Light Reflected (INT)': reflection,
    'Total Solar Energy Rejected (TSER)': tser,
    'UV Rejection (UVR)': '99%',
  },
}));

// Source: user-provided Cooper Safety comparison table, with estimated values for 2 Mil.
const cooperSafety = [
  {
    brand: 'COOPER', series: 'Safety Series', model: 'SAFETY 4 MIL',
    specs: {
      'Thickness': '101.6 µm',
      'Tensile Strength T.D (psi)': '33,050',
      'Tensile Strength M.D (psi)': '39,947',
      'Elongation T.D (%)': '88%',
      'Elongation M.D (%)': '73%',
      'Break Strength T.D (lbs/inch)': '78.5',
      'Break Strength M.D (lbs/inch)': '94.4',
      'Total Luminous (%)': '87.1%',
      'Puncture Resistance Load (lbs)': '52.3',
      'Peel Strength (gr/inch)': '>1,800',
      'Melting Point (°C)': '255–265',
      'Visible Light Transmittance (VLT)': '100%',
    },
  },
  {
    brand: 'COOPER', series: 'Safety Series', model: 'SAFETY 2 MIL',
    specs: {
      'Specification Status': 'Estimated',
      'Thickness': '50.8 µm',
      'Tensile Strength T.D (psi)': '16,000',
      'Tensile Strength M.D (psi)': '18,000',
      'Elongation T.D (%)': '50%',
      'Elongation M.D (%)': '45%',
      'Break Strength T.D (lbs/inch)': '39.25',
      'Break Strength M.D (lbs/inch)': '50.20',
      'Total Luminous (%)': '90%',
      'Puncture Resistance Load (lbs)': '31.5',
      'Peel Strength (gr/inch)': '>1,800',
      'Melting Point (°C)': '255–265',
      'Visible Light Transmittance (VLT)': '100%',
    },
  },
];

// Source: user-provided American King Ultra UV labels. Reflection is listed interior, then exterior.
const americanKingUltraUV = [
  ['05', '0.10', '74.08%', '5.40%', '74.00%', '5%', '5%'],
  ['15', '0.13', '68.05%', '14.00%', '84.00%', '5%', '9%'],
  ['30', '0.22', '64.20%', '33.00%', '88.90%', '6%', '8%'],
  ['70', '0.44', '60.80%', '71.00%', '91.40%', '8%', '8%'],
].map(([model, shgc, tser, vlt, irr, interior, exterior]) => ({
  brand: 'AMERICAN KING',
  series: 'ULTRA UV400',
  model: `ULTRA UV${model}`,
  warranty: '10',
  specs: {
    'UV Rejection (UVR)': '100%',
    'Solar Heat Gain Coefficient (SHGC)': shgc,
    'Total Solar Energy Rejected (TSER)': tser,
    'Visible Light Transmittance (VLT)': vlt,
    'Infrared Rejected (IRR)': irr,
    'Visible Light Reflected (INT)': interior,
    'Visible Light Reflected (EXT)': exterior,
  },
}));

// Transmission is from 3M's 5525SE-300 bulletin and CRYSTAL Glass Finishes data sheet.
const scotchcalStickerSpecs = new Map([
  ['7725SE-314', 'ฝ้าแบบกระจกกัดกรด', 'Etched Glass Effect', '85%', '6 mm clear glass'],
  ['7725SE-324', 'ฝ้าคริสตัลลายพ่นทราย', 'Crystal Sandblast Effect', '72%', '6 mm clear glass'],
  ['5525SE-314', 'ฝ้าเรียบ', 'Smooth Frosted', '87% ± 2%', 'Film only'],
  ['5525SE-324', 'ฝ้าลายพ่นทราย', 'Sandblast Effect', '69% ± 2%', 'Film only'],
].map(([model, previousSurface, surface, transmission, testBasis]) => [identity({ brand: '3M', model }), {
  specs: {
    'Surface': surface,
    'Privacy': 'Light passes, view blurred',
    'Light Transmission (VLT)': transmission,
    'Test Basis': testBasis,
  },
  previousDefaults: {
    'ผิวฟิล์ม': previousSurface,
    'การมองผ่าน': 'แสงผ่าน ช่วยบังสายตา',
    ...(model === '5525SE-314' && {
      'แสงส่องผ่าน (ตัวฟิล์ม)': '87% ± 2%',
      'เหมาะกับ': 'ประตูและฉากกั้นกระจก',
      'ตัดเป็นลาย': 'โลโก้และตัวอักษร',
    }),
  },
}]));

// Source: 3M decorative glass film brochure and GOODFILM's Scotchcal product page.
scotchcalStickerSpecs.set(identity({ brand: '3M', model: 'OP10-114E' }), {
  specs: {
    'Film Type': 'Decorative Frosted Vinyl',
    'Suitable For': 'Glass Doors & Partitions',
    'Adhesive': 'Clear Permanent Acrylic',
    'Custom Cutting': 'Logos & Patterns',
  },
  previousDefaults: {},
});

// Source: user-provided 3M-5525-7725.jpg. The stated durations are service life.
const scotchcal = [
  ['7725SE-314', 'Dusted Crystal', '10 years', '3–5 years'],
  ['7725SE-324', 'Frosted Crystal', '10 years', '3–5 years'],
  ['5525SE-314', 'Haze', '5 years', '2–3 years'],
  ['5525SE-324', 'Sandblast', '5 years', '2–3 years'],
  ['OP10-114E', 'Clear', '2 years'],
].map(([model, finish, indoorLife, outdoorLife]) => ({
  brand: '3M', series: 'Scotchcal', model,
  specs: {
    ...scotchcalStickerSpecs.get(identity({ brand: '3M', model }))?.specs,
    'Finish': finish,
    'Installation': outdoorLife ? 'Indoor / Outdoor' : 'Indoor only',
    'Indoor Service Life': indoorLife,
    ...(outdoorLife && { 'Outdoor Service Life': outdoorLife }),
  },
}));

const catalogReleases = [
  { version: '3m-catalog-24-models-2026-11-12', films: [...ceramicX, ...ceramicCA, ...ceramicIR, ...reflective, ...prestige] },
  { version: '3m-catalog-28-models-2026-11-21', films: prestigeExterior },
  { version: '3m-catalog-31-models-2026-11-21', films: nightVision },
  { version: '3m-catalog-36-models-2026-11-21', films: scotchcal },
  { version: '3m-catalog-36-models-2026-11-21-scotchcal-details', films: [] },
  { version: scotchcalUsesVersion, films: [] },
  { version: '3m-catalog-36-models-2026-11-21-scotchcal-light', films: [] },
  { version: '3m-catalog-36-models-2026-11-21-scotchcal-english', films: [] },
  { version: '3m-catalog-36-models-2026-11-21-op10-details', films: [] },
  { version: '3m-catalog-40-models-2026-12-01-obsidian', films: obsidian },
  { version: 'cooper-safety-2-and-4-mil', films: cooperSafety },
  { version: catalogAdditionsVersion, films: americanKingUltraUV },
];

export const catalogAdditions = catalogReleases.flatMap(release => release.films);

export function withCatalogAdditions(database, additions = catalogAdditions) {
  const existing = new Set(database.map(identity));
  // Older bundled records have names only; enrich those without replacing edited specs.
  const enriched = database.map(film => {
    const key = identity(film);
    const addition = additions.find(item => identity(item) === key);
    const specs = film.specs || {};
    if (addition && !Object.keys(specs).length) {
      return { ...addition, ...film, warranty: film.warranty || addition.warranty, specs: { ...addition.specs } };
    }

    const sticker = scotchcalStickerSpecs.get(key);
    if (!sticker) return film;

    const previousLabels = Object.keys(sticker.previousDefaults)
      .filter(label => specs[label] === sticker.previousDefaults[label]);
    const missingSpecs = Object.keys(sticker.specs).some(label => !Object.hasOwn(specs, label));
    if (!previousLabels.length && !missingSpecs) return film;

    const updatedSpecs = { ...sticker.specs, ...specs };
    for (const label of previousLabels) delete updatedSpecs[label];
    return { ...film, specs: updatedSpecs };
  });
  return [...enriched, ...additions
    .filter(film => !existing.has(identity(film)))
    .map(film => ({ ...film, specs: { ...film.specs } }))];
}

export function updateSavedCatalog(database, savedVersion) {
  if (savedVersion === catalogAdditionsVersion) return database;
  // Preserve edits and deletions from the releases this browser already applied.
  const savedReleaseIndex = catalogReleases.findIndex(release => release.version === savedVersion);
  const additions = catalogReleases.slice(savedReleaseIndex + 1).flatMap(release => release.films);
  return withCatalogAdditions(database, additions);
}
