import React, { useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useOrder } from '../context/OrderContext'
import { 
  Shield, 
  CheckCircle, 
  XCircle,
  ArrowLeft,
  Package,
  Lock
} from 'lucide-react'

export default function VerifyDelivery() {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const { orders, verifyOTP } = useOrder()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [verifying, setVerifying] = useState(false)
  const [result, setResult] = useState(null)
  const inputRefs = useRef([])

  const order = orders.find(o => o.id === orderId)

  const handleChange = (index, value) => {
    if (value.length > 1) return
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = async () => {
    const code = otp.join('')
    if (code.length !== 6) return

    setVerifying(true)
    
    // Simulate verification delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const verificationResult = verifyOTP(orderId, code)
    setResult(verificationResult)
    setVerifying(false)

    if (verificationResult.success) {
      setTimeout(() => {
        navigate('/app/dashboard')
      }, 2000)
    }
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900">Order Not Found</h2>
          <p className="text-gray-500 mt-2">The order you're looking for doesn't exist</p>
          <button
            onClick={() => navigate('/app/dashboard')}
            className="mt-6 inline-flex items-center gap-2 text-red-600 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  if (order.otpVerified) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Already Verified!</h2>
          <p className="text-gray-500 mt-2">
            This delivery has already been verified. Thank you for using JDS!
          </p>
          <button
            onClick={() => navigate('/app/dashboard')}
            className="mt-6 w-full py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => navigate('/app/track')}
          className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Tracking
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Verify Delivery</h1>
            <p className="text-red-100 mt-2">Enter the 6-digit code to confirm receipt</p>
          </div>

          <div className="p-8">
            {/* Order Info */}
            <div className="bg-gray-50 rounded-xl p-4 mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">Order ID</span>
                <span className="font-semibold text-gray-900">{order.id}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">Item</span>
                <span className="font-medium text-gray-900">{order.item}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Rider</span>
                <span className="font-medium text-gray-900">{order.riderName || 'Not assigned'}</span>
              </div>
            </div>

            {/* OTP Input */}
            <div className="text-center mb-8">
              <p className="text-sm text-gray-600 mb-4">
                Enter the OTP code shared by your delivery agent
              </p>
              <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={el => inputRefs.current[index] = el}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="otp-input"
                    disabled={verifying || result?.success}
                  />
                ))}
              </div>
            </div>

            {/* Result Message */}
            {result && (
              <div className={`rounded-xl p-4 mb-6 flex items-center gap-3 ${
                result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
              }`}>
                {result.success ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600" />
                )}
                <div>
                  <p className={`font-medium ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                    {result.success ? 'Verification Successful!' : 'Invalid Code'}
                  </p>
                  <p className={`text-sm ${result.success ? 'text-green-600' : 'text-red-600'}`}>
                    {result.message}
                  </p>
                </div>
              </div>
            )}

            {/* Verify Button */}
            <button
              onClick={handleSubmit}
              disabled={otp.join('').length !== 6 || verifying || result?.success}
              className="w-full py-4 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {verifying ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Verify Delivery
                </>
              )}
            </button>

            {/* Help Text */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Didn't receive the code?{' '}
              <button className="text-red-600 hover:text-red-700 font-medium">
                Contact Rider
              </button>
            </p>
          </div>
        </div>

        {/* Security Info */}
        <div className="mt-6 flex items-start gap-3 text-sm text-gray-500">
          <Shield className="w-5 h-5 flex-shrink-0" />
          <p>
            This OTP verification ensures secure handover. Both parties must have matching 
            codes to complete the delivery.
          </p>
        </div>
      </div>
    </div>
  )
}
