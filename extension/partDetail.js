function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function normalizeOem(text) {
  return (text ?? '').replace(/\s+/g, '').toUpperCase()
}

function findOemLink(oem) {
  const target = normalizeOem(oem)
  const selectors = [
    '.catalogs-part-number-group a.catalogs-part-number',
    'a.catalogs-part-number.catalogs-part-search-link',
    'a.catalogs-part-number',
  ]
  for (const selector of selectors) {
    for (const link of document.querySelectorAll(selector)) {
      if (normalizeOem(link.textContent) === target) return link
    }
  }
  return null
}

function findSectionRoot(modal, keyword) {
  const key = keyword.toLowerCase()
  const candidates = modal.querySelectorAll(
    'h1, h2, h3, h4, h5, .catalogs-search-modal__head, [class*="title"], [class*="heading"]',
  )
  for (const el of candidates) {
    const label = (el.textContent ?? '').trim().toLowerCase()
    if (!label.includes(key)) continue
    return (
      el.closest('section') ??
      el.closest('[class*="block"]') ??
      el.parentElement?.parentElement ??
      el.parentElement
    )
  }
  return null
}

async function imageToDataUrl(src) {
  if (!src) return ''
  try {
    const abs = new URL(src, window.location.origin).href
    const res = await fetch(abs)
    if (!res.ok) return abs
    const blob = await res.blob()
    return await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(String(reader.result))
      reader.onerror = () => reject(reader.error)
      reader.readAsDataURL(blob)
    })
  } catch {
    try {
      return new URL(src, window.location.origin).href
    } catch {
      return src
    }
  }
}

function pickMainImage(modal) {
  const imgs = [...modal.querySelectorAll('img[src]')].filter((img) => {
    const box = img.getBoundingClientRect()
    return box.width >= 48 && box.height >= 48
  })
  imgs.sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)
  return imgs[0]?.getAttribute('src') ?? ''
}

function parseWeight(modal) {
  const text = modal.textContent ?? ''
  const match = text.match(/Weight,\s*kg\s*([\d.,]+)/i)
  if (match) {
    return `${match[1].replace(',', '.')} kg`
  }
  const rows = modal.querySelectorAll('tr, li, p, div, span')
  for (const el of rows) {
    const rowText = (el.textContent ?? '').trim()
    if (/weight,\s*kg/i.test(rowText)) {
      const num = rowText.match(/([\d.,]+)/)
      if (num) return `${num[1].replace(',', '.')} kg`
    }
  }
  return ''
}

function parseCompatibility(modal) {
  const root = findSectionRoot(modal, 'compatibility')
  const scope = root ?? modal
  const tags = new Set()

  scope.querySelectorAll('a, span, div, li').forEach((el) => {
    const t = (el.textContent ?? '').trim()
    if (t.length < 2 || t.length > 32) return
    if (/^compatibility$/i.test(t) || /weight/i.test(t)) return
    if (/^[\d.,]+$/.test(t)) return
    if (/^[A-Z0-9][A-Z0-9\s\-]{1,20}$/.test(t)) tags.add(t)
  })

  if (tags.size === 0) {
    const bodyText = (scope.textContent ?? '').split('Compatibility')[1]
    if (bodyText) {
      const chunk = bodyText.slice(0, 400)
      const words = chunk.match(/\b[A-Z][A-Z0-9]{2,12}\b/g)
      words?.slice(0, 12).forEach((w) => tags.add(w))
    }
  }

  return [...tags].slice(0, 24)
}

function parseSubstitutions(modal) {
  const root = findSectionRoot(modal, 'substitution')
  if (!root) return []

  const items = []
  const cardSelectors = [
    '[class*="substitution"]',
    '[class*="analog"]',
    '[class*="card"]',
    'li',
    'a[href*="part"]',
  ]

  const seen = new Set()
  for (const selector of cardSelectors) {
    for (const card of root.querySelectorAll(selector)) {
      const partLink = card.querySelector('a[href]') ?? (card.matches('a[href]') ? card : null)
      const img = card.querySelector('img[src]')
      const partNumber = normalizeOem(
        partLink?.textContent ||
          card.querySelector('[class*="part-number"], [class*="number"]')?.textContent ||
          '',
      )
      if (!partNumber || partNumber.length < 3 || seen.has(partNumber)) continue
      seen.add(partNumber)

      const brand =
        (card.querySelector('[class*="brand"], [class*="make"]')?.textContent ?? '').trim() ||
        (card.querySelector('small, .sub')?.textContent ?? '').trim() ||
        ''

      items.push({
        brand,
        partNumber,
        imageUrl: img?.getAttribute('src') ?? '',
      })
    }
    if (items.length > 0) break
  }

  return items.slice(0, 20)
}

async function waitForOpenModal(timeoutMs) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    const modal = document.querySelector('.catalogs-search-modal.is-open')
    if (modal) {
      const img = modal.querySelector('img[src]')
      const head = modal.querySelector('.catalogs-search-modal__head')
      const hasText = (modal.textContent ?? '').trim().length > 40
      if (img?.src || head || hasText) return modal
    }
    await sleep(200)
  }
  throw new Error('PartSouq modal açılmadı (.catalogs-search-modal.is-open)')
}

function closeModal() {
  const closeBtn = document.querySelector(
    'button.catalogs-search-modal__close, .catalogs-search-modal.is-open button.catalogs-search-modal__close',
  )
  closeBtn?.click()
}

async function scrapeOpenModal(modal) {
  const rawImage = pickMainImage(modal)
  const imageUrl = await imageToDataUrl(rawImage)
  const substitutions = parseSubstitutions(modal)
  const enrichedSubs = await Promise.all(
    substitutions.map(async (sub) => ({
      ...sub,
      imageUrl: sub.imageUrl ? await imageToDataUrl(sub.imageUrl) : '',
    })),
  )

  return {
    imageUrl,
    weight: parseWeight(modal),
    compatibility: parseCompatibility(modal),
    substitutions: enrichedSubs,
  }
}

/** @param {string} oem */
async function loadPartDetail(oem) {
  const link = findOemLink(oem)
  if (!link) {
    throw new Error(`OEM linki bulunamadı: ${oem}`)
  }

  link.click()
  let modal
  try {
    modal = await waitForOpenModal(10000)
    const data = await scrapeOpenModal(modal)
    return { oem: normalizeOem(oem), ...data }
  } finally {
    closeModal()
    await sleep(250)
  }
}

globalThis.MercenPartDetail = { loadPartDetail, findOemLink }