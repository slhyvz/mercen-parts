import type { CatalogPart, VinLookupResult } from '../types/parts'

/** Geliştirme / eklenti yokken arayüzü göstermek için örnek katalog. */
export function demoVinLookup(vin: string): VinLookupResult {
  return {
    vin,
    vehicleLabel: 'Örnek — eklenti bağlandığında gerçek araç bilgisi',
    categories: [
      {
        id: 'engine',
        name: 'Motor',
        children: [
          { id: 'engine-oil-filter', name: 'Yağ filtresi şeması' },
          { id: 'engine-timing', name: 'Triger seti şeması' },
        ],
      },
      {
        id: 'brake',
        name: 'Fren',
        children: [
          { id: 'brake-front-disc', name: 'Ön disk balata şeması' },
          { id: 'brake-rear-disc', name: 'Arka disk balata şeması' },
        ],
      },
      {
        id: 'suspension',
        name: 'Süspansiyon',
        children: [{ id: 'susp-front-strut', name: 'Ön amortisör şeması' }],
      },
    ],
  }
}

const DEMO_PARTS: Record<string, CatalogPart[]> = {
  'engine-oil-filter': [
    { id: '1', oemCode: '03H115561', name: 'Yağ filtresi', pnc: '1', qty: 1 },
    { id: '2', oemCode: 'N90813202', name: 'Conta', pnc: '2', qty: 1 },
  ],
  'brake-front-disc': [
    { id: '3', oemCode: '1K0615301AB', name: 'Ön fren diskı', pnc: '10', qty: 2 },
    { id: '4', oemCode: '1K0698151F', name: 'Ön balata takımı', pnc: '11', qty: 1 },
  ],
}

export function demoListParts(schemaId: string): CatalogPart[] {
  return DEMO_PARTS[schemaId] ?? [
    { id: 'x', oemCode: '—', name: 'Bu şema için parça bulunamadı', pnc: '—', qty: 0 },
  ]
}