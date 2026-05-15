import React, { useState } from 'react'
import { useAggregation } from '../context/AggregationContext'
import {
  Layers,
  MapPin,
  Package,
  Truck,
  TrendingDown,
  BarChart3,
  RefreshCw,
  Unlock,
  Lock,
  SendHorizonal,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  Settings2,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

// ── Helpers ──────────────────────────────────────────────────────────────────

const statusConfig = {
  pending:    { label: 'Pending',    color: 'bg-amber-100 text-amber-700',   dot: 'bg-amber-500' },
  dispatched: { label: 'Dispatched', color: 'bg-blue-100 text-blue-700',     dot: 'bg-blue-500' },
  delivered:  { label: 'Delivered',  color: 'bg-green-100 text-green-700',   dot: 'bg-green-500' },
  unbundled:  { label: 'Unbundled',  color: 'bg-red-100 text-red-700',       dot: 'bg-red-500' }
}

function StatusBadge({ status }) {
  const cfg = statusConfig[status] ?? statusConfig.pending
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  )
}

function MetricCard({ icon: Icon, label, value, sub, color = 'bg-red-500', highlight }) {
  return (
    <div className={`bg-white rounded-2xl p-5 shadow-sm border ${highlight ? 'border-red-300 ring-1 ring-red-200' : 'border-gray-100'} hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-xs font-medium uppercase tracking-wide">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
          {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
        </div>
        <div className={`${color} p-3 rounded-xl`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  )
}

// ── Policy Panel ─────────────────────────────────────────────────────────────

function PolicyPanel({ policy, onUpdate, onRerun, isProcessing }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="bg-gray-900 p-2 rounded-xl">
            <Settings2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Aggregation Policy</p>
            <p className="text-xs text-gray-500">Tune clustering parameters</p>
          </div>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>

      {open && (
        <div className="p-5 pt-0 border-t border-gray-100">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {/* Spatial Radius */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Spatial Radius (m)
              </label>
              <input
                type="number"
                min="100"
                max="10000"
                step="100"
                value={policy.radiusM}
                onChange={(e) => onUpdate({ radiusM: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-400 mt-1">Orders within this radius are grouped</p>
            </div>

            {/* Time Window */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Time Window (min)
              </label>
              <input
                type="number"
                min="5"
                max="120"
                step="5"
                value={policy.windowMin}
                onChange={(e) => onUpdate({ windowMin: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-400 mt-1">Max age difference between orders</p>
            </div>

            {/* Max Weight */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Max Weight (kg)
              </label>
              <input
                type="number"
                min="5"
                max="500"
                step="5"
                value={policy.maxWeightKg}
                onChange={(e) => onUpdate({ maxWeightKg: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-400 mt-1">Max cluster payload weight</p>
            </div>

            {/* Max Volume */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Max Volume (L)
              </label>
              <input
                type="number"
                min="10"
                max="2000"
                step="10"
                value={policy.maxVolumeL}
                onChange={(e) => onUpdate({ maxVolumeL: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-400 mt-1">Max cluster volume capacity</p>
            </div>
          </div>

          <button
            onClick={onRerun}
            disabled={isProcessing}
            className="mt-4 flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
            Re-run Clustering
          </button>
        </div>
      )}
    </div>
  )
}

// ── Cluster Card ─────────────────────────────────────────────────────────────

function ClusterCard({ cluster, onUnbundle, onRebundle, onDispatch }) {
  const [expanded, setExpanded] = useState(false)
  const isUnbundled = cluster.isManuallyUnbundled

  return (
    <div className={`bg-white rounded-2xl border shadow-sm transition-all ${isUnbundled ? 'border-red-200 bg-red-50/30' : 'border-gray-100 hover:border-gray-200 hover:shadow-md'}`}>
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`p-2.5 rounded-xl flex-shrink-0 ${isUnbundled ? 'bg-red-100' : 'bg-red-600'}`}>
              <Layers className={`w-5 h-5 ${isUnbundled ? 'text-red-500' : 'text-white'}`} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-gray-900">{cluster.id}</span>
                <StatusBadge status={cluster.status} />
                {isUnbundled && (
                  <span className="flex items-center gap-1 text-xs text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                    <AlertTriangle className="w-3 h-3" /> Manual override
                  </span>
                )}
              </div>
              <p className="text-gray-500 text-sm mt-0.5">
                {cluster.orderCount} order{cluster.orderCount !== 1 ? 's' : ''} ·{' '}
                {cluster.totalWeightKg} kg · ₦{cluster.totalValue.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Load factor pill */}
          <div className="flex-shrink-0 text-right">
            <div className={`text-lg font-bold ${cluster.loadFactor >= 80 ? 'text-green-600' : cluster.loadFactor >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
              {cluster.loadFactor}%
            </div>
            <p className="text-xs text-gray-400">load factor</p>
          </div>
        </div>

        {/* Load bar */}
        <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              cluster.loadFactor >= 80 ? 'bg-green-500' :
              cluster.loadFactor >= 50 ? 'bg-amber-500' : 'bg-red-400'
            }`}
            style={{ width: `${cluster.loadFactor}%` }}
          />
        </div>

        {/* Centroid */}
        {cluster.centroid && (
          <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-500">
            <MapPin className="w-3.5 h-3.5 text-red-500" />
            Centroid: {cluster.centroid.lat.toFixed(4)}°N, {cluster.centroid.lng.toFixed(4)}°E
          </div>
        )}
      </div>

      {/* Expanded order list */}
      {expanded && (
        <div className="px-5 pb-4 border-t border-gray-100">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-4 mb-2">Bundled Orders</p>
          <div className="space-y-2">
            {cluster.members.map((order) => (
              <div key={order.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">{order.id}</span>
                  <span className="text-xs text-gray-500">— {order.item}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{order.weightKg ?? order.weight} kg</span>
                  <span className="text-gray-300">|</span>
                  <span>₦{(order.price ?? 0).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer actions */}
      <div className="px-5 py-3 bg-gray-50 rounded-b-2xl border-t border-gray-100 flex items-center justify-between gap-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-900 transition-colors"
        >
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          {expanded ? 'Hide' : 'View'} orders
        </button>

        <div className="flex items-center gap-2">
          {isUnbundled ? (
            <button
              onClick={() => onRebundle(cluster.id)}
              className="flex items-center gap-1.5 text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              <Lock className="w-3.5 h-3.5" />
              Re-bundle
            </button>
          ) : (
            <>
              <button
                onClick={() => onUnbundle(cluster.id)}
                className="flex items-center gap-1.5 text-xs bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors font-medium"
              >
                <Unlock className="w-3.5 h-3.5" />
                Unbundle
              </button>
              {cluster.status === 'pending' && (
                <button
                  onClick={() => onDispatch(cluster.id)}
                  className="flex items-center gap-1.5 text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  <SendHorizonal className="w-3.5 h-3.5" />
                  Dispatch
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function Clusters() {
  const {
    clusters,
    metrics,
    policy,
    ingestionLog,
    isProcessing,
    lastRunAt,
    runPipeline,
    unbundleCluster,
    rebundleCluster,
    dispatchCluster,
    updatePolicy
  } = useAggregation()

  const [filter, setFilter] = useState('all')

  const filteredClusters = clusters.filter((c) => {
    if (filter === 'all') return true
    return c.status === filter
  })

  const filterCounts = {
    all:        clusters.length,
    pending:    clusters.filter((c) => c.status === 'pending').length,
    dispatched: clusters.filter((c) => c.status === 'dispatched').length,
    unbundled:  clusters.filter((c) => c.status === 'unbundled').length
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Consolidation Dashboard</h2>
            <div className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Aggregation Layer
            </div>
          </div>
          <p className="text-gray-500 text-sm mt-1">
            Orders are automatically clustered to maximise vehicle utilisation and cut operational costs.
          </p>
        </div>
        <button
          onClick={runPipeline}
          disabled={isProcessing}
          className="flex-shrink-0 flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-800 disabled:opacity-60 transition-colors shadow-sm"
        >
          <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
          {isProcessing ? 'Clustering…' : 'Refresh'}
        </button>
      </div>

      {/* Ingestion info bar */}
      {ingestionLog && (
        <div className="flex items-center gap-3 text-sm bg-white rounded-xl border border-gray-100 px-4 py-3 shadow-sm">
          <div className="flex items-center gap-1.5 text-green-600">
            <CheckCircle2 className="w-4 h-4" />
            <span className="font-semibold">{ingestionLog.valid}</span> valid orders
          </div>
          {ingestionLog.invalid > 0 && (
            <div className="flex items-center gap-1.5 text-amber-600">
              <AlertTriangle className="w-4 h-4" />
              <span className="font-semibold">{ingestionLog.invalid}</span> flagged
            </div>
          )}
          <div className="ml-auto flex items-center gap-1.5 text-gray-400 text-xs">
            <Clock className="w-3.5 h-3.5" />
            {lastRunAt ? `Last run: ${new Date(lastRunAt).toLocaleTimeString()}` : 'Not yet run'}
          </div>
        </div>
      )}

      {/* KPI Metrics */}
      {metrics && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            icon={Layers}
            label="Consolidation Ratio"
            value={`${metrics.consolidationRatio}×`}
            sub={`${metrics.eligibleOrders} orders → ${metrics.totalClusters} clusters`}
            color="bg-red-600"
            highlight
          />
          <MetricCard
            icon={BarChart3}
            label="Avg. Load Factor"
            value={`${metrics.avgLoadFactor}%`}
            sub="Vehicle utilisation"
            color="bg-indigo-500"
          />
          <MetricCard
            icon={Truck}
            label="Trips Saved"
            value={metrics.tripsSaved}
            sub={`${metrics.savingsPercent}% fewer trips`}
            color="bg-green-500"
          />
          <MetricCard
            icon={TrendingDown}
            label="Est. Cost Saved"
            value={`₦${(metrics.estimatedSavingsNGN / 1000).toFixed(1)}k`}
            sub="vs. individual delivery"
            color="bg-amber-500"
          />
        </div>
      )}

      {/* Policy Panel */}
      <PolicyPanel
        policy={policy}
        onUpdate={updatePolicy}
        onRerun={runPipeline}
        isProcessing={isProcessing}
      />

      {/* Benefits callout */}
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { icon: TrendingDown, label: '15–35%', sub: 'Reduction in operational costs', color: 'from-green-50 to-emerald-50 border-green-200', iconColor: 'text-green-600' },
          { icon: CheckCircle2, label: '20–40%', sub: 'Fewer failed delivery attempts', color: 'from-blue-50 to-indigo-50 border-blue-200', iconColor: 'text-blue-600' },
          { icon: Zap, label: '90%+', sub: 'On-time delivery rate target', color: 'from-amber-50 to-orange-50 border-amber-200', iconColor: 'text-amber-600' }
        ].map((b, i) => (
          <div key={i} className={`bg-gradient-to-br ${b.color} border rounded-2xl p-4 flex items-center gap-3`}>
            <b.icon className={`w-8 h-8 flex-shrink-0 ${b.iconColor}`} />
            <div>
              <p className="text-xl font-bold text-gray-900">{b.label}</p>
              <p className="text-xs text-gray-600">{b.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Cluster list */}
      <div>
        {/* Filter tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-4">
          {['all', 'pending', 'dispatched', 'unbundled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                filter === tab
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}{' '}
              <span className="text-xs opacity-60">({filterCounts[tab]})</span>
            </button>
          ))}
        </div>

        {isProcessing ? (
          <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-gray-600 font-medium">Running clustering pipeline…</p>
            <p className="text-gray-400 text-sm mt-1">Grouping orders by location, time & capacity</p>
          </div>
        ) : filteredClusters.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
            <Layers className="w-10 h-10 text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">No clusters in this view</p>
            <p className="text-gray-400 text-sm">Create more orders or adjust the policy settings</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredClusters.map((cluster) => (
              <ClusterCard
                key={cluster.id}
                cluster={cluster}
                onUnbundle={unbundleCluster}
                onRebundle={rebundleCluster}
                onDispatch={dispatchCluster}
              />
            ))}
          </div>
        )}
      </div>

      {/* Info note */}
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-2xl p-4 text-sm text-blue-800">
        <Info className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
        <div>
          <strong>Two-Layer Pipeline:</strong> Orders are first validated by the Ingestion Service (Layer 0), then spatially
          + temporally + capacity-grouped by the Clustering Engine (Layer 1). The resulting cluster centroids feed directly
          into the Route Optimisation layer on the Track page.
        </div>
      </div>
    </div>
  )
}
