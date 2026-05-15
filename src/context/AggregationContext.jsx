import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useOrder } from './OrderContext'
import { ingestOrder } from '../utils/ingestionService'
import {
  clusterOrders,
  consolidationRatio,
  estimateSavings,
  DEFAULT_SPATIAL_RADIUS_M,
  DEFAULT_TIME_WINDOW_MIN,
  DEFAULT_MAX_WEIGHT_KG,
  DEFAULT_MAX_VOLUME_L
} from '../utils/clusteringEngine'

const AggregationContext = createContext(null)

export function AggregationProvider({ children }) {
  const { orders } = useOrder()

  // ── Policy settings (tunable by Fleet Manager) ──────────────────────────
  const [policy, setPolicy] = useState({
    radiusM:     DEFAULT_SPATIAL_RADIUS_M,
    windowMin:   DEFAULT_TIME_WINDOW_MIN,
    maxWeightKg: DEFAULT_MAX_WEIGHT_KG,
    maxVolumeL:  DEFAULT_MAX_VOLUME_L
  })

  // ── Pipeline state ───────────────────────────────────────────────────────
  const [enrichedOrders, setEnrichedOrders] = useState([])
  const [ingestionLog,   setIngestionLog]   = useState({ valid: 0, invalid: 0, errors: [] })
  const [clusters,       setClusters]       = useState([])
  const [metrics,        setMetrics]        = useState(null)
  const [isProcessing,   setIsProcessing]   = useState(false)
  const [lastRunAt,      setLastRunAt]      = useState(null)

  // ── Run pipeline ─────────────────────────────────────────────────────────
  const runPipeline = useCallback(() => {
    setIsProcessing(true)

    // Simulate async (would be a server call in production)
    setTimeout(() => {
      // Layer 0 — Ingestion & validation
      const ingested = orders.map((o) => {
        const result = ingestOrder(o)
        return result.order
      })

      const validCount   = ingested.filter((o) => !o.ingestionErrors?.length).length
      const invalidCount = ingested.length - validCount
      const allErrors    = ingested.flatMap((o) => o.ingestionErrors ?? [])

      setEnrichedOrders(ingested)
      setIngestionLog({ valid: validCount, invalid: invalidCount, errors: allErrors })

      // Layer 1 — Spatial + temporal + capacity clustering
      // Only cluster orders that aren't already delivered/cancelled
      const eligible = ingested.filter(
        (o) => o.status !== 'delivered' && o.status !== 'cancelled'
      )
      const newClusters = clusterOrders(eligible, policy)

      // Preserve manual unbundle decisions from previous run
      setClusters((prev) => {
        const unbundledIds = new Set(
          prev.filter((c) => c.isManuallyUnbundled).map((c) => c.id)
        )
        return newClusters.map((c) =>
          unbundledIds.has(c.id) ? { ...c, isManuallyUnbundled: true, status: 'unbundled' } : c
        )
      })

      // ── Metrics ──────────────────────────────────────────────────────────
      const ratio   = consolidationRatio(eligible.length, newClusters.length)
      const savings = estimateSavings(newClusters)

      const avgLoad =
        newClusters.length
          ? newClusters.reduce((s, c) => s + c.loadFactor, 0) / newClusters.length
          : 0

      setMetrics({
        totalOrders:          orders.length,
        eligibleOrders:       eligible.length,
        totalClusters:        newClusters.length,
        consolidationRatio:   ratio,
        avgLoadFactor:        parseFloat(avgLoad.toFixed(1)),
        tripsSaved:           savings.tripsSaved,
        estimatedSavingsNGN:  savings.moneySaved,
        savingsPercent:       savings.savingsPercent
      })

      setLastRunAt(new Date().toISOString())
      setIsProcessing(false)
    }, 600)
  }, [orders, policy])

  // Auto-run whenever orders or policy changes
  useEffect(() => {
    runPipeline()
  }, [runPipeline])

  // ── Manual override ───────────────────────────────────────────────────────
  const unbundleCluster = useCallback((clusterId) => {
    setClusters((prev) =>
      prev.map((c) =>
        c.id === clusterId
          ? { ...c, isManuallyUnbundled: true, status: 'unbundled' }
          : c
      )
    )
  }, [])

  const rebundleCluster = useCallback((clusterId) => {
    setClusters((prev) =>
      prev.map((c) =>
        c.id === clusterId
          ? { ...c, isManuallyUnbundled: false, status: 'pending' }
          : c
      )
    )
  }, [])

  const updatePolicy = useCallback((updates) => {
    setPolicy((prev) => ({ ...prev, ...updates }))
  }, [])

  // ── Dispatch a cluster ────────────────────────────────────────────────────
  const dispatchCluster = useCallback((clusterId) => {
    setClusters((prev) =>
      prev.map((c) =>
        c.id === clusterId && !c.isManuallyUnbundled
          ? { ...c, status: 'dispatched', dispatchedAt: new Date().toISOString() }
          : c
      )
    )
  }, [])

  const value = {
    // Data
    enrichedOrders,
    ingestionLog,
    clusters,
    metrics,
    policy,
    isProcessing,
    lastRunAt,
    // Actions
    runPipeline,
    unbundleCluster,
    rebundleCluster,
    dispatchCluster,
    updatePolicy
  }

  return (
    <AggregationContext.Provider value={value}>
      {children}
    </AggregationContext.Provider>
  )
}

export const useAggregation = () => useContext(AggregationContext)
