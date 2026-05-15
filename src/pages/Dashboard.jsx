import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useOrder } from '../context/OrderContext'
import { useAggregation } from '../context/AggregationContext'
import { 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Truck, 
  ArrowRight,
  Star,
  TrendingUp,
  Calendar,
  Layers
} from 'lucide-react'

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  in_transit: 'bg-blue-100 text-blue-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700'
}

const statusIcons = {
  pending: Clock,
  in_transit: Truck,
  delivered: CheckCircle,
  cancelled: Package
}

export default function Dashboard() {
  const { user } = useAuth()
  const { orders } = useOrder()
  const { metrics } = useAggregation()
  
  const recentOrders = orders.slice(0, 5)
  
  const stats = [
    { 
      label: 'Total Orders', 
      value: orders.length, 
      icon: Package, 
      color: 'bg-blue-500',
      trend: '+12%' 
    },
    { 
      label: 'In Transit', 
      value: orders.filter(o => o.status === 'in_transit').length, 
      icon: Truck, 
      color: 'bg-yellow-500',
      trend: '+5%' 
    },
    { 
      label: 'Delivered', 
      value: orders.filter(o => o.status === 'delivered').length, 
      icon: CheckCircle, 
      color: 'bg-green-500',
      trend: '+18%' 
    },
    { 
      label: 'Consolidation Ratio',
      value: metrics ? `${metrics.consolidationRatio}×` : '—',
      icon: Layers,
      color: 'bg-red-600',
      trend: metrics ? `${metrics.totalClusters} clusters` : 'pending'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2 text-green-600 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{stat.trend}</span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-4 gap-4">
        <Link 
          to="/app/create-order"
          className="bg-gradient-to-br from-red-600 to-red-700 p-6 rounded-2xl text-white hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg">New Delivery</p>
              <p className="text-red-100 text-sm mt-1">Create a new order</p>
            </div>
            <div className="bg-white/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
              <Package className="w-6 h-6" />
            </div>
          </div>
        </Link>
        
        <Link 
          to="/app/track"
          className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-2xl text-white hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg">Track Order</p>
              <p className="text-blue-100 text-sm mt-1">Monitor deliveries</p>
            </div>
            <div className="bg-white/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
          </div>
        </Link>
        
        <Link 
          to="/app/clusters"
          className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl text-white hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg">Clusters</p>
              <p className="text-gray-300 text-sm mt-1">View consolidation</p>
            </div>
            <div className="bg-white/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
          </div>
        </Link>

        <Link 
          to="/app/chat"
          className="bg-gradient-to-br from-purple-600 to-purple-700 p-6 rounded-2xl text-white hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg">Messages</p>
              <p className="text-purple-100 text-sm mt-1">Chat with riders</p>
            </div>
            <div className="bg-white/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
          <Link to="/app/track" className="text-red-600 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {recentOrders.map((order) => {
            const StatusIcon = statusIcons[order.status]
            return (
              <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className={`p-3 rounded-xl ${statusColors[order.status]}`}>
                      <StatusIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900">{order.id}</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">{order.item}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {order.pickup.substring(0, 25)}...
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(order.estimatedDelivery).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">₦{order.price.toLocaleString()}</p>
                    <p className="text-gray-500 text-sm">{order.weight}</p>
                    {order.riderName && (
                      <div className="flex items-center gap-1 mt-2 text-sm text-gray-500">
                        <Truck className="w-4 h-4" />
                        {order.riderName}
                        {order.status === 'delivered' && (
                          <span className="flex items-center gap-1 ml-2">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            5.0
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* OTP Info Card */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="bg-amber-500 p-3 rounded-xl">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Secure Delivery with OTP</h3>
            <p className="text-gray-600 text-sm mt-1">
              All our deliveries use a secure 6-digit OTP verification system. 
              Both customer and rider have matching codes to ensure safe handover.
            </p>
            <Link to="/app/track" className="inline-flex items-center gap-1 text-amber-700 text-sm font-medium mt-3 hover:gap-2 transition-all">
              Track your delivery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
