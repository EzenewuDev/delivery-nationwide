/**
 * JDS Ingestion Service
 * Layer 0 — validates, cleans, and enriches raw order data
 * before it enters the aggregation pipeline.
 */

// Nigeria bounding box (rough)
const NIGERIA_BOUNDS = {
  minLat: 4.0,
  maxLat: 13.9,
  minLng: 2.7,
  maxLng: 14.7
}

/**
 * Validate that a coordinate pair is a real GPS position inside Nigeria.
 */
export function validateCoordinates(lat, lng) {
  if (typeof lat !== 'number' || typeof lng !== 'number') return false
  if (isNaN(lat) || isNaN(lng)) return false
  if (lat < NIGERIA_BOUNDS.minLat || lat > NIGERIA_BOUNDS.maxLat) return false
  if (lng < NIGERIA_BOUNDS.minLng || lng > NIGERIA_BOUNDS.maxLng) return false
  return true
}

/**
 * Parse a weight string ("2.5 kg") → number in kg.
 */
export function parseWeight(weightStr) {
  if (typeof weightStr === 'number') return weightStr
  const match = String(weightStr).match(/[\d.]+/)
  return match ? parseFloat(match[0]) : 0
}

/**
 * Parse a volume string ("30 L" or "30cm³") → litres as number.
 * Falls back to weight-based estimate when no volume is provided.
 */
export function parseVolume(volumeStr, weightKg = 0) {
  if (!volumeStr) return weightKg * 2 // rough heuristic: 2 L per kg
  const match = String(volumeStr).match(/[\d.]+/)
  return match ? parseFloat(match[0]) : weightKg * 2
}

/**
 * Assign a neighbourhood label from rough coordinate buckets.
 * In a real system this would call a reverse-geocoder.
 */
export function deriveNeighbourhood(lat, lng) {
  const latBucket = Math.round(lat * 10) / 10
  const lngBucket = Math.round(lng * 10) / 10
  return `zone_${latBucket}_${lngBucket}`
}

/**
 * Full ingestion pipeline for a single raw order object.
 * Returns { valid: bool, order: enrichedOrder, errors: string[] }
 */
export function ingestOrder(rawOrder) {
  const errors = []

  // ── Coordinate validation ────────────────────────────────────────
  const lat = rawOrder?.coordinates?.lat ?? null
  const lng = rawOrder?.coordinates?.lng ?? null

  let coordinates = null
  if (lat !== null && lng !== null && validateCoordinates(lat, lng)) {
    coordinates = { lat, lng }
  } else if (lat !== null || lng !== null) {
    errors.push('Invalid or out-of-bounds coordinates — defaulted to null')
  }

  // ── Weight / volume ──────────────────────────────────────────────
  const weightKg = parseWeight(rawOrder.weight)
  const volumeLitres = parseVolume(rawOrder.volume, weightKg)

  if (weightKg <= 0) errors.push('Weight could not be parsed')

  // ── Required fields ──────────────────────────────────────────────
  if (!rawOrder.id) errors.push('Missing order ID')
  if (!rawOrder.pickup) errors.push('Missing pickup address')
  if (!rawOrder.delivery) errors.push('Missing delivery address')

  const enriched = {
    ...rawOrder,
    coordinates,
    weightKg,
    volumeLitres,
    neighbourhood: coordinates ? deriveNeighbourhood(lat, lng) : null,
    ingestedAt: new Date().toISOString(),
    ingestionErrors: errors
  }

  return { valid: errors.length === 0, order: enriched, errors }
}

/**
 * Batch-ingest an array of raw orders.
 * Returns { valid: enrichedOrder[], invalid: { raw, errors }[] }
 */
export function batchIngest(rawOrders) {
  const valid = []
  const invalid = []
  for (const raw of rawOrders) {
    const result = ingestOrder(raw)
    if (result.valid) {
      valid.push(result.order)
    } else {
      invalid.push({ raw, errors: result.errors })
    }
  }
  return { valid, invalid }
}
