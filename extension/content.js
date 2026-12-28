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

async function waitForCatalog(vin, timeoutMs) {
  const deadline = Date.now() + timeoutMs

  while (Date.now() < deadline) {
    const tree = document.querySelector('.catalogs-category-tree')
    if (tree) {
      return parsers.parseVinLookup(vin)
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
  if (document.querySelector('.catalogs-category-tree')) {
    return parsers.parseVinLookup(vin)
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
globalThis.MercenContent = { MERCEN_AWAIT_NAV, submitIntroVinSearch, waitForCatalog }