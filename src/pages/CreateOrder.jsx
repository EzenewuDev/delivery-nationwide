import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOrder } from '../context/OrderContext'
import { useAuth } from '../context/AuthContext'
import { 
  ArrowLeft, 
  MapPin, 
  Package, 
  Weight, 
  CreditCard,
  ChevronRight,
  CheckCircle,
  Truck,
  Clock,
  Shield
} from 'lucide-react'

export default function CreateOrder() {
  const navigate = useNavigate()
  const { createOrder } = useOrder()
  const { user } = useAuth()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [createdOrder, setCreatedOrder] = useState(null)
  const [formData, setFormData] = useState({
    pickup: '',
    delivery: '',
    item: '',
    weight: '1-5',
    category: 'general',
    recipientName: '',
    recipientPhone: '',
    instructions: '',
    priority: 'standard'
  })

  const handleSubmit = async () => {
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const prices = {
      '1-5': 1500,
      '5-10': 2500,
      '10-20': 4000,
      '20+': 6000
    }
    
    const newOrder = createOrder({
      ...formData,
      customerName: user?.name || 'Customer',
      customerPhone: user?.phone || '+2348000000000',
      price: prices[formData.weight] || 1500
    })
    
    setCreatedOrder(newOrder)
    setLoading(false)
    setStep(4)
  }

  const steps = [
    { number: 1, title: 'Pickup & Delivery', icon: MapPin },
    { number: 2, title: 'Package Details', icon: Package },
    { number: 3, title: 'Recipient Info', icon: Truck },
    { number: 4, title: 'Confirmation', icon: CheckCircle }
  ]

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => step > 1 && !createdOrder ? setStep(step - 1) : navigate('/app/dashboard')}
        className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        {step === 1 ? 'Back to Dashboard' : 'Previous Step'}
      </button>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((s, index) => {
            const Icon = s.icon
            const isActive = s.number === step
            const isCompleted = s.number < step || createdOrder
            
            return (
              <div key={s.number} className="flex items-center">
                <div className={`flex flex-col items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    isActive ? 'bg-red-600 text-white' :
                    isCompleted ? 'bg-green-500 text-white' :
                    'bg-gray-200 text-gray-500'
                  }`}>
                    {isCompleted && s.number !== step ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <span className={`text-xs mt-2 font-medium ${
                    isActive ? 'text-red-600' :
                    isCompleted ? 'text-green-600' :
                    'text-gray-500'
                  }`}>
                    {s.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-full h-1 mx-4 ${
                    s.number < step || createdOrder ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step 1: Locations */}
      {step === 1 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Where are we picking up and delivering?</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pickup Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600" />
                <input
                  type="text"
                  value={formData.pickup}
                  onChange={(e) => setFormData({...formData, pickup: e.target.value})}
                  placeholder="Enter pickup address"
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <ChevronRight className="w-5 h-5 text-gray-400 rotate-90" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivery Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />
                <input
                  type="text"
                  value={formData.delivery}
                  onChange={(e) => setFormData({...formData, delivery: e.target.value})}
                  placeholder="Enter delivery address"
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!formData.pickup || !formData.delivery}
            className="w-full mt-8 py-4 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      )}

      {/* Step 2: Package Details */}
      {step === 2 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Tell us about your package</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Item Description
              </label>
              <div className="relative">
                <Package className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.item}
                  onChange={(e) => setFormData({...formData, item: e.target.value})}
                  placeholder="What are you sending?"
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Weight Range
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '1-5', label: '1-5 kg', price: '₦1,500' },
                  { value: '5-10', label: '5-10 kg', price: '₦2,500' },
                  { value: '10-20', label: '10-20 kg', price: '₦4,000' },
                  { value: '20+', label: '20+ kg', price: '₦6,000' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({...formData, weight: option.value})}
                    className={`p-4 border-2 rounded-xl text-left transition-all ${
                      formData.weight === option.value
                        ? 'border-red-600 bg-red-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{option.label}</span>
                      <span className="text-red-600 font-semibold">{option.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="general">General Items</option>
                <option value="electronics">Electronics</option>
                <option value="documents">Documents</option>
                <option value="food">Food & Groceries</option>
                <option value="fashion">Fashion & Accessories</option>
                <option value="fragile">Fragile Items</option>
              </select>
            </div>
          </div>

          <button
            onClick={() => setStep(3)}
            disabled={!formData.item}
            className="w-full mt-8 py-4 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      )}

      {/* Step 3: Recipient */}
      {step === 3 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Who will receive the package?</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Name
              </label>
              <input
                type="text"
                value={formData.recipientName}
                onChange={(e) => setFormData({...formData, recipientName: e.target.value})}
                placeholder="Full name of recipient"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Phone
              </label>
              <input
                type="tel"
                value={formData.recipientPhone}
                onChange={(e) => setFormData({...formData, recipientPhone: e.target.value})}
                placeholder="+234 800 000 0000"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivery Instructions (Optional)
              </label>
              <textarea
                value={formData.instructions}
                onChange={(e) => setFormData({...formData, instructions: e.target.value})}
                placeholder="Any special instructions for the rider..."
                rows={3}
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Delivery Priority
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'standard', label: 'Standard', time: '24-48 hrs', price: '+₦0' },
                  { value: 'express', label: 'Express', time: 'Same day', price: '+₦1,000' },
                  { value: 'urgent', label: 'Urgent', time: '2-4 hrs', price: '+₦2,500' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({...formData, priority: option.value})}
                    className={`p-3 border-2 rounded-xl text-center transition-all ${
                      formData.priority === option.value
                        ? 'border-red-600 bg-red-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="font-medium text-gray-900">{option.label}</p>
                    <p className="text-xs text-gray-500 mt-1">{option.time}</p>
                    <p className="text-sm text-red-600 font-semibold mt-1">{option.price}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!formData.recipientName || !formData.recipientPhone || loading}
            className="w-full mt-8 py-4 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating Order...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                Create Order
              </>
            )}
          </button>
        </div>
      )}

      {/* Step 4: Confirmation */}
      {step === 4 && createdOrder && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Created Successfully!</h2>
          <p className="text-gray-500 mb-8">
            Your delivery order has been placed and a rider will be assigned soon.
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-bold text-gray-900">{createdOrder.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Delivery Code</p>
                <p className="font-bold text-amber-600 text-xl">{createdOrder.otp}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">From</p>
                <p className="font-medium text-gray-900 text-sm">{createdOrder.pickup}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">To</p>
                <p className="font-medium text-gray-900 text-sm">{createdOrder.delivery}</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <p className="text-sm text-amber-800 text-left">
                <strong>Important:</strong> Save your delivery code <strong>{createdOrder.otp}</strong>. 
                Share this with the rider only when you receive your package.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate('/app/track')}
              className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition-colors"
            >
              Track Order
            </button>
            <button
              onClick={() => navigate('/app/dashboard')}
              className="flex-1 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
