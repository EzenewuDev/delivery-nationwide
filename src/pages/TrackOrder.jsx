import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useOrder } from '../context/OrderContext'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import { 
  Search, 
  MapPin, 
  Package, 
  Clock, 
  CheckCircle, 
  Truck, 
  ChevronRight,
  Navigation,
  Shield,
  Eye
} from 'lucide-react'
import 'leaflet/dist/leaflet.css'

const statusSteps = [
  { key: 'order_placed', label: 'Order Placed', icon: Package },
  { key: 'picked_up', label: 'Picked Up', icon: MapPin },
  { key: 'in_transit', label: 'In Transit', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle }
]

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  in_transit: 'bg-blue-100 text-blue-700 border-blue-200',
  delivered: 'bg-green-100 text-green-700 border-green-200'
}

export default function TrackOrder() {
  const { orders, getOrderById } = useOrder()
  const [searchId, setSearchId] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [mapCenter, setMapCenter] = useState([6.5244, 3.3792])

  useEffect(() => {
    if (orders.length > 0 && !selectedOrder) {
      setSelectedOrder(orders[0])
    }
  }, [orders])

  const handleSearch = (e) => {
    e.preventDefault()
    const order = getOrderById(searchId.toUpperCase())
    if (order) {
      setSelectedOrder(order)
    }
  }

  const getStepStatus = (stepKey, orderStatus, history) => {
    const stepIndex = statusSteps.findIndex(s => s.key === stepKey)
    const currentIndex = statusSteps.findIndex(s => s.key === orderStatus || 
      history?.some(h => h.status === s.key))
    
    if (history?.some(h => h.status === stepKey)) return 'completed'
    if (stepKey === orderStatus) return 'current'
    if (stepIndex < currentIndex) return 'completed'
    return 'pending'
  }

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Track Your Delivery</h2>
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter order ID (e.g., ORD-001)"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <Navigation className="w-5 h-5" />
            Track
          </button>
        </form>
      </div>

      {selectedOrder ? (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="lg:col-span-1 space-y-6">
            {/* Order Info Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className={`p-4 border-b ${statusColors[selectedOrder.status]}`}>
                <div className="flex items-center justify-between">
                  <span className="font-semibold capitalize">
                    {selectedOrder.status.replace('_', ' ')}
                  </span>
                  <Shield className="w-5 h-5" />
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="text-lg font-bold text-gray-900">{selectedOrder.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Item</p>
                  <p className="font-medium text-gray-900">{selectedOrder.item}</p>
                  <p className="text-sm text-gray-500">{selectedOrder.weight}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Price</p>
                  <p className="text-lg font-bold text-gray-900">₦{selectedOrder.price.toLocaleString()}</p>
                </div>
                {selectedOrder.riderName && (
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500">Rider</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <Truck className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{selectedOrder.riderName}</p>
                        <p className="text-sm text-gray-500">{selectedOrder.riderPhone}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* OTP Card */}
            {selectedOrder.otp && !selectedOrder.otpVerified && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-amber-500 p-2 rounded-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900">Delivery Code</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Share this code with your rider to verify delivery
                </p>
                <div className="bg-white rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-amber-600 tracking-widest">
                    {selectedOrder.otp}
                  </p>
                </div>
                <Link 
                  to={`/app/verify/${selectedOrder.id}`}
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-amber-500 text-white py-2 rounded-xl font-medium hover:bg-amber-600 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Verify Delivery
                </Link>
              </div>
            )}

            {/* Delivery Address */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Delivery Details</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">From</p>
                    <p className="text-sm font-medium text-gray-900">{selectedOrder.pickup}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Navigation className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">To</p>
                    <p className="text-sm font-medium text-gray-900">{selectedOrder.delivery}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tracking Timeline & Map */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Timeline */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-6">Delivery Progress</h3>
              <div className="relative">
                <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.max(25, (statusSteps.findIndex(s => 
                        selectedOrder.status === s.key || 
                        selectedOrder.trackingHistory?.some(h => h.status === s.key)
                      ) + 1) / statusSteps.length * 100)}%` 
                    }}
                  />
                </div>
                <div className="relative flex justify-between">
                  {statusSteps.map((step, index) => {
                    const Icon = step.icon
                    const stepStatus = getStepStatus(step.key, selectedOrder.status, selectedOrder.trackingHistory)
                    return (
                      <div key={step.key} className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                          stepStatus === 'completed' ? 'bg-green-500 border-green-500' :
                          stepStatus === 'current' ? 'bg-red-600 border-red-600 animate-pulse' :
                          'bg-white border-gray-300'
                        }`}>
                          <Icon className={`w-5 h-5 ${
                            stepStatus === 'pending' ? 'text-gray-400' : 'text-white'
                          }`} />
                        </div>
                        <p className={`mt-3 text-sm font-medium ${
                          stepStatus === 'pending' ? 'text-gray-400' : 'text-gray-900'
                        }`}>
                          {step.label}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Live Map */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Live Location</h3>
                {selectedOrder.status === 'in_transit' && (
                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Live tracking active
                  </div>
                )}
              </div>
              <div className="h-[400px] rounded-xl overflow-hidden">
                <MapContainer 
                  center={selectedOrder.coordinates || mapCenter} 
                  zoom={13} 
                  className="h-full w-full"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {selectedOrder.coordinates && (
                    <Marker position={[selectedOrder.coordinates.lat, selectedOrder.coordinates.lng]}>
                      <Popup>
                        <div className="text-center">
                          <p className="font-semibold">{selectedOrder.riderName || 'Rider'}</p>
                          <p className="text-sm text-gray-600">Current Location</p>
                        </div>
                      </Popup>
                    </Marker>
                  )}
                </MapContainer>
              </div>
            </div>

            {/* Tracking History */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Tracking History</h3>
              <div className="space-y-4">
                {selectedOrder.trackingHistory?.map((event, index) => {
                  const StepIcon = statusSteps.find(s => s.key === event.status)?.icon || Package
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <StepIcon className="w-5 h-5 text-gray-600" />
                        </div>
                        {index < selectedOrder.trackingHistory.length - 1 && (
                          <div className="w-0.5 flex-1 bg-gray-200 my-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="font-medium text-gray-900 capitalize">
                          {event.status.replace('_', ' ')}
                        </p>
                        <p className="text-sm text-gray-500">{event.location}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(event.time).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No orders found</h3>
          <p className="text-gray-500 mt-2">Enter an order ID to track your delivery</p>
        </div>
      )}
    </div>
  )
}
