/**
 * JDS Clustering Engine
 * Implements a simplified DBSCAN-inspired spatial + temporal + capacity
 * clustering algorithm for parcel consolidation (Layer 1 of the pipeline).
 */

// ── Constants ────────────────────────────────────────────────────────────────

/** Approximate metres per degree of latitude */
const METRES_PER_DEG_LAT = 111_000

/** Max spatial radius to consider two orders "neighbours" (metres) */
export const DEFAULT_SPATIAL_RADIUS_M = 1_500   // 1.5 km

/** Max temporal window: orders placed within this many minutes can be grouped */
export const DEFAULT_TIME_WINDOW_MIN = 30

/** Maximum vehicle load for a single cluster */
export const DEFAULT_MAX_WEIGHT_KG = 50
export const DEFAULT_MAX_VOLUME_L  = 200

// ── Geo helpers ──────────────────────────────────────────────────────────────

/**
 * Haversine distance between two GPS points (returns metres).
 */
export function haversineDistance(a, b) {
  const R = 6_371_000 // Earth radius in metres
  const toRad = (deg) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const sinDLat = Math.sin(dLat / 2)
  const sinDLng = Math.sin(dLng / 2)
  const h =
    sinDLat * sinDLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng
  return 2 * R * Math.asin(Math.sqrt(h))
}

/**
 * Compute the centroid (average lat/lng) of an array of coordinates.
 */
export function computeCentroid(coords) {
  if (!coords.length) return null
  const sum = coords.reduce(
    (acc, c) => ({ lat: acc.lat + c.lat, lng: acc.lng + c.lng }),
    { lat: 0, lng: 0 }
  )
  return { lat: sum.lat / coords.length, lng: sum.lng / coords.length }
}

// ── Temporal helper ──────────────────────────────────────────────────────────

/**
 * Returns true if two ISO-string timestamps are within `windowMin` minutes.
 */
export function withinTimeWindow(isoA, isoB, windowMin = DEFAULT_TIME_WINDOW_MIN) {
  const diff = Math.abs(new Date(isoA) - new Date(isoB))
  return diff <= windowMin * 60 * 1000
}

// ── Core clustering algorithm ────────────────────────────────────────────────

/**
 * Group `orders` into clusters using a greedy DBSCAN-like approach:
 *   1. Skip orders with no coordinates (they become standalone clusters).
 *   2. For each un-assigned order, search for spatially + temporally nearby
 *      un-assigned orders.
 *   3. Accumulate weight & volume; stop adding when capacity is exceeded.
 *   4. Compute cluster centroid, generate an ID, and attach metadata.
 *
 * @param {object[]} orders            - Enriched orders from ingestion pipeline
 * @param {object}   [opts]            - Tuning options
 * @param {number}   [opts.radiusM]    - Spatial radius in metres
 * @param {number}   [opts.windowMin]  - Temporal window in minutes
 * @param {number}   [opts.maxWeightKg]
 * @param {number}   [opts.maxVolumeL]
 * @returns {object[]} Array of OrderCluster objects
 */
export function clusterOrders(orders, opts = {}) {
  const {
    radiusM    = DEFAULT_SPATIAL_RADIUS_M,
    windowMin  = DEFAULT_TIME_WINDOW_MIN,
    maxWeightKg = DEFAULT_MAX_WEIGHT_KG,
    maxVolumeL  = DEFAULT_MAX_VOLUME_L
  } = opts

  const assigned = new Set()
  const clusters = []
  let clusterSeq = 1

  for (let i = 0; i < orders.length; i++) {
    if (assigned.has(i)) continue

    const seed = orders[i]
    assigned.add(i)

    const members = [seed]
    let totalWeight = seed.weightKg ?? 0
    let totalVolume = seed.volumeLitres ?? 0

    // Only do spatial search when seed has valid coordinates
    if (seed.coordinates) {
      for (let j = 0; j < orders.length; j++) {
        if (assigned.has(j)) continue
        const candidate = orders[j]
        if (!candidate.coordinates) continue

        const dist = haversineDistance(seed.coordinates, candidate.coordinates)
        if (dist > radiusM) continue

        const inTime = withinTimeWindow(seed.createdAt, candidate.createdAt, windowMin)
        if (!inTime) continue

        const projectedWeight = totalWeight + (candidate.weightKg ?? 0)
        const projectedVolume = totalVolume + (candidate.volumeLitres ?? 0)
        if (projectedWeight > maxWeightKg || projectedVolume > maxVolumeL) continue

        // All checks passed — absorb into this cluster
        members.push(candidate)
        assigned.add(j)
        totalWeight = projectedWeight
        totalVolume = projectedVolume
      }
    }

    // Build the cluster object
    const validCoords = members
      .filter((o) => o.coordinates)
      .map((o) => o.coordinates)

    const centroid = computeCentroid(validCoords)
    const totalValue = members.reduce((s, o) => s + (o.price ?? 0), 0)

    clusters.push({
      id: `CLU-${String(clusterSeq++).padStart(4, '0')}`,
      orderIds: members.map((o) => o.id),
      orderCount: members.length,
      centroid,
      totalWeightKg: parseFloat(totalWeight.toFixed(2)),
      totalVolumeL: parseFloat(totalVolume.toFixed(2)),
      totalValue,
      loadFactor: parseFloat(Math.min((totalWeight / maxWeightKg) * 100, 100).toFixed(1)),
      status: 'pending',          // pending | dispatched | delivered | unbundled
      isManuallyUnbundled: false,
      neighbourhood: members[0].neighbourhood ?? null,
      createdAt: new Date().toISOString(),
      members                     // full order objects for reference
    })
  }

  return clusters
}

// ── Consolidation metrics ────────────────────────────────────────────────────

/**
 * Compute the consolidation ratio: original orders → resulting clusters.
 * e.g. 100 orders → 15 clusters = "6.7× consolidation"
 */
export function consolidationRatio(totalOrders, totalClusters) {
  if (!totalClusters) return 0
  return parseFloat((totalOrders / totalClusters).toFixed(1))
}

/**
 * Estimate cost savings assuming each cluster replaces N individual trips.
 * baseCostPerTrip — average cost of one solo trip in ₦
 */
export function estimateSavings(clusters, baseCostPerTrip = 3_500) {
  const totalSoloTrips = clusters.reduce((s, c) => s + c.orderCount, 0)
  const actualTrips = clusters.length
  const tripsSaved = totalSoloTrips - actualTrips
  const moneySaved = tripsSaved * baseCostPerTrip
  return { tripsSaved, moneySaved, savingsPercent: totalSoloTrips
    ? parseFloat(((tripsSaved / totalSoloTrips) * 100).toFixed(1))
    : 0 }
}
