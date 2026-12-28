/** Yerel HTTP köprüsü — makineye özel yol yok; varsayılan localhost. */
export const MERCEN_BRIDGE_PORT = 4546

export const MERCEN_BRIDGE_BASES = [
  import.meta.env.VITE_MERCEN_BRIDGE_URL?.replace(/\/$/, '') || `http://127.0.0.1:${MERCEN_BRIDGE_PORT}`,
  `http://localhost:${MERCEN_BRIDGE_PORT}`,
]