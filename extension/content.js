const parsers = globalThis.MercenParsers

const MERCEN_AWAIT_NAV = '__mercenAwaitNavigation'

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function findVinInput() {
  return (
    document.querySelector('.intro-search-block input') ||
    document.querySelector('input[placeholder*="VIN" i]') ||
    document.querySelector('input[name="q"]')
  )
}

/** Ana sayfa `.intro-search-block` üzerinden şase araması (adımlar 1–3). */
function submitIntroVinSearch(vin) {
  if (document.querySelector('.catalogs-category-tree')) {
    return { submitted: false, alreadyOnCatalog: true }
  }

  const block = document.querySelector('.intro-search-block')
  const input = findVinInput()
  if (!input) {
    throw new Error('PartSouq şase arama kutusu bulunamadı (.intro-search-block)')
  }

  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  if (setter) setter.call(input, vin)
  else input.value = vin

  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.dispatchEvent(new Event('change', { bubbles: true }))

  const form = block?.querySelector('form') ?? document.querySelector('.intro-search-block form')
  const submitBtn = document.querySelector('.intro-search-block button[type="submit"]')

  if (form?.requestSubmit) {
    form.requestSubmit()
  } else if (submitBtn) {
    submitBtn.click()
  } else if (form) {
    form.submit()
  } else {
    throw new Error('PartSouq arama formu gönderilemedi')
  }

  return { submitted: true }
}

function hasCatalogTree() {
  return Boolean(document.querySelector('.catalogs-category-tree'))
}

function vehiclePickerRoot() {
  return (
    document.querySelector('main.catalogs-page.catalogs-index') ||
    document.querySelector('.catalogs-page.catalogs-index') ||
    document.querySelector('main.catalogs-page') ||
    document.querySelector('.catalogs-index')
  )
}

function isCatalogVehicleLink(el) {
  const href = (el.getAttribute('href') || '').trim()
  if (!href || href === '#' || href.startsWith('javascript:')) return false
  if (/\/search\//i.test(href)) return false
  return /\/catalog\//i.test(href) || /\bshow\b/i.test(href)
}

function normalizePickerLabel(text) {
  return (text || '').replace(/\s+/g, ' ').trim()
}

function isViewActionLabel(text) {
  const t = normalizePickerLabel(text).toLowerCase()
  if (!t) return false
  if (t === 'view' || t === 'görüntüle' || t === 'goruntule') return true
  return /→\s*(view|görüntüle|goruntule)\b/.test(t)
}

function findVehiclePickerOpenLink(scope) {
  const root = scope || document
  const catalogLinks = [...root.querySelectorAll('a[href]')].filter(isCatalogVehicleLink)
  if (catalogLinks.length > 0) return catalogLinks[0]

  const actions = [...root.querySelectorAll('a, button')]
  for (const el of actions) {
    if (isViewActionLabel(el.textContent)) return el
    const nested = el.querySelector?.('a[href]')
    if (nested && isCatalogVehicleLink(nested)) return nested
  }

  const rowLink = root.querySelector(
    'table tbody tr a[href*="/catalog/"], table tbody tr a[href*="show"], table tbody tr a',
  )
  if (rowLink && (isCatalogVehicleLink(rowLink) || rowLink.closest('table tbody tr'))) {
    return rowLink
  }

  return null
}

function isVehiclePickerPage() {
  if (hasCatalogTree()) return false
  const root = vehiclePickerRoot()
  if (root && findVehiclePickerOpenLink(root)) return true
  if (/\/search\/all\b/i.test(location.pathname) && findVehiclePickerOpenLink(document)) {
    return true
  }
  return false
}

/** Çoklu araç sonuç tablosunda ilk katalog bağlantısına tıkla. */
async function autoPickFirstVehicle() {
  if (!isVehiclePickerPage()) return false
  const link = findVehiclePickerOpenLink(vehiclePickerRoot() || document)
  if (!link) return false
  link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }))
  if (typeof link.click === 'function') link.click()
  await sleep(350)
  return true
}

async function waitForCatalog(vin, timeoutMs) {
  const deadline = Date.now() + timeoutMs

  while (Date.now() < deadline) {
    if (hasCatalogTree()) {
      return parsers.parseVinLookup(vin)
    }

    if (isVehiclePickerPage()) {
      await autoPickFirstVehicle()
      await sleep(300)
      continue
    }

    await sleep(250)
  }

  throw new Error('Katalog sayfası yüklenmedi (.catalogs-category-tree yok)')
}

async function waitForPartsTable(timeoutMs) {
  const deadline = Date.now() + timeoutMs

  while (Date.now() < deadline) {
    const parts = parsers.parsePartsTable()
    if (parts.length > 0) return parts

    const table = document.querySelector('.catalogs-parts-table')
    const row = table?.querySelector('tr.has-details')
    if (table && row) {
      const retry = parsers.parsePartsTable()
      if (retry.length > 0) return retry
    }

    await sleep(300)
  }

  return parsers.parsePartsTable()
}

/**
 * SEARCH_VIN: katalog sayfasındaysa doğrudan oku; ana sayfadaysa formu gönder
 * (navigasyon sonrası arka plan WAIT_FOR_CATALOG ile adım 4'ü tamamlar).
 */
async function handleSearchVin(vin, timeoutMs) {
  if (hasCatalogTree()) {
    return parsers.parseVinLookup(vin)
  }

  if (isVehiclePickerPage()) {
    await autoPickFirstVehicle()
    return { [MERCEN_AWAIT_NAV]: true }
  }

  const hasIntro =
    document.querySelector('.intro-search-block') || findVinInput()

  if (hasIntro) {
    submitIntroVinSearch(vin)
    return { [MERCEN_AWAIT_NAV]: true }
  }

  return waitForCatalog(vin, timeoutMs)
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type !== 'MERCEN_REQUEST') return

  const { request } = msg

  if (request.type === 'SUBMIT_INTRO_VIN_SEARCH') {
    try {
      const data = submitIntroVinSearch(request.vin)
      sendResponse({ ok: true, data })
    } catch (err) {
      sendResponse({ ok: false, error: String(err) })
    }
    return
  }

  if (request.type === 'WAIT_FOR_CATALOG') {
    ;(async () => {
      try {
        const data = await waitForCatalog(request.vin, request.timeout ?? 60000)
        sendResponse({ ok: true, data })
      } catch (err) {
        sendResponse({ ok: false, error: String(err) })
      }
    })()
    return true
  }

  if (request.type === 'SEARCH_VIN' || request.type === 'VIN_LOOKUP') {
    ;(async () => {
      try {
        const timeout = request.timeout ?? 60000
        const data = await handleSearchVin(request.vin, timeout)
        sendResponse({ ok: true, data })
      } catch (err) {
        sendResponse({ ok: false, error: String(err) })
      }
    })()
    return true
  }

  if (request.type === 'LOAD_PART_DETAIL') {
    ;(async () => {
      try {
        const detail = globalThis.MercenPartDetail
        if (!detail?.loadPartDetail) {
          throw new Error('Part detail modülü yüklenmedi')
        }
        const data = await detail.loadPartDetail(request.oem)
        sendResponse({ ok: true, data })
      } catch (err) {
        sendResponse({ ok: false, error: String(err) })
      }
    })()
    return true
  }

  if (request.type === 'WAIT_FOR_PARTS_TABLE' || request.type === 'LIST_PARTS') {
    ;(async () => {
      try {
        const timeout = request.timeout ?? 60000
        const data = await waitForPartsTable(timeout)
        sendResponse({ ok: true, data })
      } catch (err) {
        sendResponse({ ok: false, error: String(err) })
      }
    })()
    return true
  }

  sendResponse({ ok: false, error: 'Bilinmeyen istek' })
  return false
})

// İç kullanım — background modülü yok, bayrak adını dışa aktar
globalThis.MercenContent = {
  MERCEN_AWAIT_NAV,
  submitIntroVinSearch,
  waitForCatalog,
  autoPickFirstVehicle,
  isVehiclePickerPage,
}