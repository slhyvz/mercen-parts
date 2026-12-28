/** Mercen Parts ↔ Electron HTTP köprüsü (tüm makinelerde aynı; sadece localhost) */
globalThis.__MERCEN_BRIDGE__ = {
  port: 4546,
  bases: ['http://127.0.0.1:4546', 'http://localhost:4546'],
  pollMs: 1750,
  alarmMinutes: 1,
}