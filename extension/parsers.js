/** @typedef {{ id: string, name: string, diagramUrl?: string }} MercenSchema */
/** @typedef {{ id: string, name: string, children: MercenSchema[] }} MercenCategory */

function mercenText(el) {
  return (el?.textContent ?? '').trim()
}

function mercenAbsoluteUrl(href) {
  if (!href) return ''
  try {
    return new URL(href, window.location.origin).href
  } catch {
    return href
  }
}

/**
 * Yalnızca diyagram detay sayfasındaki parça tablosu.
 * @returns {Array<{ id: string, oemCode: string, name: string, pnc: string, qty: number }>}
 */
function parsePartsTable() {
  const table = document.querySelector('.catalogs-parts-table')
  if (!table) return []

  const parts = []
  const rows = table.querySelectorAll('tr.has-details')

  rows.forEach((row, index) => {
    const oem = mercenText(
      row.querySelector('a.catalogs-part-number.catalogs-part-search-link'),
    )
    const name = mercenText(row.querySelector('.catalogs-part-description'))
    const cells = row.querySelectorAll('td')
    const pnc = mercenText(cells[2])
    const qtyRaw = mercenText(cells[3])
    const qty = Number.parseInt(qtyRaw, 10)

    if (!oem) return

    parts.push({
      id: `p-${oem}-${index}`,
      oemCode: oem.replace(/\s+/g, ''),
      name: name || 'Parça',
      pnc: pnc || '—',
      qty: Number.isFinite(qty) ? qty : 1,
    })
  })

  return parts
}

/** @returns {MercenSchema[]} */
function parseSchemaCards() {
  const cards = document.querySelectorAll('a.catalogs-unit-card')
  const schemas = []

  cards.forEach((card, index) => {
    const hrefAttr = card.getAttribute('href') ?? ''
    const url = card.href || mercenAbsoluteUrl(hrefAttr)
    const body = card.querySelector('.catalogs-unit-card__body')
    const name =
      mercenText(body) ||
      mercenText(card.querySelector('.catalogs-unit-card__title')) ||
      mercenText(card)

    if (!name || !url) return

    schemas.push({ id: url, name, url, diagramUrl: url })
  })

  return schemas
}

/** @returns {MercenCategory[]} */
function parseCategoryTree() {
  const tree = document.querySelector('.catalogs-category-tree')
  if (!tree) return []

  const schemas = parseSchemaCards()
  const labels = tree.querySelectorAll('span.catalogs-category-tree__label')
  /** @type {MercenCategory[]} */
  const categories = []
  let activeCategoryId = null

  labels.forEach((labelEl, index) => {
    const name = mercenText(labelEl)
    if (!name) return

    const link = labelEl.closest('a')
    const href = link?.getAttribute('href') ?? ''
    const id = href ? mercenAbsoluteUrl(href) : `category-${index}`
    const li = labelEl.closest('li')
    const isActive =
      Boolean(
        li?.classList.contains('catalogs-category-tree__item--active') ||
          li?.classList.contains('active') ||
          link?.classList.contains('active') ||
          link?.getAttribute('aria-current') === 'page',
      )

    if (isActive) activeCategoryId = id

    categories.push({ id, name, children: [] })
  })

  if (schemas.length > 0) {
    const target =
      categories.find((c) => c.id === activeCategoryId) ??
      categories[categories.length - 1]
    if (target) target.children = schemas
    else categories.push({ id: 'schemas-current', name: 'Şemalar', children: schemas })
  }

  return categories
}

function parseVehicleTitle() {
  return (
    mercenText(
      document.querySelector(
        '.catalogs-vehicle-title, .catalogs-vehicle-name, .catalogs-header__title, h1',
      ),
    ) || document.title
  )
}

function cleanCatalogTitle(raw) {
  return mercenText(raw)
    .replace(/\s*parts\s*catalog\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function isGarageNoise(text) {
  return !text || /^to\s*garage$/i.test(text.trim())
}

/** @type {Record<string, keyof { region: string, year: string, model: string, modelCode: string }>} */
const VEHICLE_FIELD_KEYS = {
  REGION: 'region',
  YEAR: 'year',
  MODEL: 'model',
  MODELCODE: 'modelCode',
  'MODEL CODE': 'modelCode',
}

function normalizeFieldLabel(text) {
  return mercenText(text).toUpperCase().replace(/[:\s]+/g, ' ').trim()
}

/**
 * @param {string} label
 * @param {string} value
 * @param {{ region: string, year: string, model: string, modelCode: string }} fields
 */
function assignVehicleField(label, value, fields) {
  const key = VEHICLE_FIELD_KEYS[normalizeFieldLabel(label)]
  if (!key || isGarageNoise(value)) return
  if (!fields[key]) fields[key] = mercenText(value)
}

/** @returns {{ title: string, region: string, year: string, model: string, modelCode: string }} */
function parseVehicleInfoTable() {
  /** @type {{ region: string, year: string, model: string, modelCode: string }} */
  const fields = { region: '', year: '', model: '', modelCode: '' }

  const scopes = [
    document.querySelector('.catalogs-vehicle-info'),
    document.querySelector('.catalogs-vehicle'),
    document.querySelector('[class*="vehicle-info"]'),
    document,
  ].filter(Boolean)

  for (const scope of scopes) {
    scope.querySelectorAll('table tr').forEach((tr) => {
      const cells = [...tr.querySelectorAll('th, td')]
      cells.forEach((cell, index) => {
        const label = normalizeFieldLabel(cell.textContent)
        if (!VEHICLE_FIELD_KEYS[label]) return
        const valueCell = cells[index + 1]
        if (valueCell) assignVehicleField(cell, valueCell, fields)
      })
    })

    scope.querySelectorAll('dl').forEach((dl) => {
      const dts = dl.querySelectorAll('dt')
      dts.forEach((dt) => {
        const dd = dt.nextElementSibling
        if (dd?.tagName === 'DD') assignVehicleField(dt, dd, fields)
      })
    })

    scope.querySelectorAll('th, dt, [class*="label"]').forEach((labelEl) => {
      const label = normalizeFieldLabel(labelEl.textContent)
      if (!VEHICLE_FIELD_KEYS[label]) return
      const sibling = labelEl.nextElementSibling
      if (sibling) assignVehicleField(labelEl, sibling, fields)
      const row = labelEl.closest('tr')
      if (row) {
        const tds = row.querySelectorAll('td')
        if (tds.length) assignVehicleField(labelEl, tds[tds.length - 1], fields)
      }
    })
  }

  const rawTitle = parseVehicleTitle()
  const title = cleanCatalogTitle(rawTitle) || rawTitle

  return {
    title,
    region: fields.region,
    year: fields.year,
    model: fields.model,
    modelCode: fields.modelCode,
  }
}

/** @param {string} vin */
function parseVinLookup(vin) {
  const vehicleInfo = parseVehicleInfoTable()
  return {
    vin,
    vehicleLabel: vehicleInfo.title,
    vehicleInfo,
    categories: parseCategoryTree(),
  }
}

// Content + test ortamı için
if (typeof globalThis !== 'undefined') {
  globalThis.MercenParsers = {
    parsePartsTable,
    parseSchemaCards,
    parseCategoryTree,
    parseVehicleTitle,
    parseVehicleInfoTable,
    parseVinLookup,
  }
}