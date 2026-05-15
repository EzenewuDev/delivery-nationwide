import React, { createContext, useContext, useState, useEffect } from 'react'

const OrderContext = createContext(null)

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString()

const mockOrders = [
  {
    id: 'ORD-001',
    status: 'delivered',
    customerName: 'John Doe',
    customerPhone: '+2348012345678',
    pickup: '12 Allen Avenue, Ikeja, Lagos',
    delivery: '45 Victoria Island, Lagos',
    item: 'Electronics Package',
    weight: '2.5 kg',
    weightKg: 2.5,
    volumeLitres: 5,
    price: 3500,
    riderName: 'Ahmed Musa',
    riderPhone: '+2348098765432',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    estimatedDelivery: '2024-01-15T14:00:00',
    actualDelivery: '2024-01-15T13:45:00',
    otp: '123456',
    otpVerified: true,
    trackingHistory: [
      { status: 'order_placed', time: '2024-01-15T09:00:00', location: 'Online' },
      { status: 'picked_up', time: '2024-01-15T10:30:00', location: '12 Allen Avenue' },
      { status: 'in_transit', time: '2024-01-15T11:00:00', location: 'Lagos-Ibadan Expressway' },
      { status: 'delivered', time: '2024-01-15T13:45:00', location: '45 Victoria Island' }
    ],
    coordinates: { lat: 6.5244, lng: 3.3792 }
  },
  {
    id: 'ORD-002',
    status: 'in_transit',
    customerName: 'Jane Smith',
    customerPhone: '+2348023456789',
    pickup: '78 Lagos Road, Ikorodu',
    delivery: '23 Lekki Phase 1, Lagos',
    item: 'Fashion Items',
    weight: '1.8 kg',
    weightKg: 1.8,
    volumeLitres: 3.6,
    price: 2800,
    riderName: 'Chidi Okafor',
    riderPhone: '+2348076543210',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    estimatedDelivery: new Date(Date.now() + 3600000 * 2).toISOString(),
    otp: generateOTP(),
    otpVerified: false,
    trackingHistory: [
      { status: 'order_placed', time: new Date(Date.now() - 3600000 * 4).toISOString(), location: 'Online' },
      { status: 'picked_up', time: new Date(Date.now() - 3600000 * 3).toISOString(), location: '78 Lagos Road, Ikorodu' },
      { status: 'in_transit', time: new Date(Date.now() - 3600000 * 2).toISOString(), location: 'Third Mainland Bridge' }
    ],
    coordinates: { lat: 6.5833, lng: 3.3667 }
  },
  {
    id: 'ORD-003',
    status: 'pending',
    customerName: 'Michael Johnson',
    customerPhone: '+2348034567890',
    pickup: '15 Broad Street, Lagos Island',
    delivery: '88 Ajah, Lagos',
    item: 'Documents',
    weight: '0.5 kg',
    weightKg: 0.5,
    volumeLitres: 1,
    price: 1500,
    riderName: null,
    riderPhone: null,
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 3600000 * 4).toISOString(),
    otp: generateOTP(),
    otpVerified: false,
    trackingHistory: [
      { status: 'order_placed', time: new Date(Date.now() - 1800000).toISOString(), location: 'Online' }
    ],
    coordinates: { lat: 6.4281, lng: 3.4219 }
  },
  {
    id: 'ORD-004',
    status: 'pending',
    customerName: 'Amaka Eze',
    customerPhone: '+2348045678901',
    pickup: '3 Aba Road, Port Harcourt',
    delivery: '12 Trans-Amadi, Port Harcourt',
    item: 'Cosmetics Bundle',
    weight: '3.2 kg',
    weightKg: 3.2,
    volumeLitres: 6.4,
    price: 2200,
    riderName: null,
    riderPhone: null,
    createdAt: new Date(Date.now() - 900000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 3600000 * 5).toISOString(),
    otp: generateOTP(),
    otpVerified: false,
    trackingHistory: [
      { status: 'order_placed', time: new Date(Date.now() - 900000).toISOString(), location: 'Online' }
    ],
    coordinates: { lat: 4.8156, lng: 7.0498 }
  },
  {
    id: 'ORD-005',
    status: 'pending',
    customerName: 'Kola Adeyemi',
    customerPhone: '+2348056789012',
    pickup: '7 Ring Road, Ibadan',
    delivery: '34 Bodija Estate, Ibadan',
    item: 'Auto Parts',
    weight: '8.0 kg',
    weightKg: 8.0,
    volumeLitres: 16,
    price: 4100,
    riderName: null,
    riderPhone: null,
    createdAt: new Date(Date.now() - 600000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 3600000 * 3).toISOString(),
    otp: generateOTP(),
    otpVerified: false,
    trackingHistory: [
      { status: 'order_placed', time: new Date(Date.now() - 600000).toISOString(), location: 'Online' }
    ],
    coordinates: { lat: 7.3775, lng: 3.9470 }
  },
  {
    id: 'ORD-006',
    status: 'pending',
    customerName: 'Fatima Bello',
    customerPhone: '+2348067890123',
    pickup: '22 Ahmadu Bello Way, Abuja',
    delivery: '5 Wuse Zone 5, Abuja',
    item: 'Office Supplies',
    weight: '5.5 kg',
    weightKg: 5.5,
    volumeLitres: 11,
    price: 3800,
    riderName: null,
    riderPhone: null,
    createdAt: new Date(Date.now() - 300000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 3600000 * 6).toISOString(),
    otp: generateOTP(),
    otpVerified: false,
    trackingHistory: [
      { status: 'order_placed', time: new Date(Date.now() - 300000).toISOString(), location: 'Online' }
    ],
    coordinates: { lat: 9.0579, lng: 7.4951 }
  },
  {
    id: 'ORD-007',
    status: 'pending',
    customerName: 'Emeka Obi',
    customerPhone: '+2348078901234',
    pickup: '10 Onitsha Road, Awka',
    delivery: '8 Ifite Road, Awka',
    item: 'Textbooks',
    weight: '4.0 kg',
    weightKg: 4.0,
    volumeLitres: 8,
    price: 1900,
    riderName: null,
    riderPhone: null,
    createdAt: new Date(Date.now() - 1200000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 3600000 * 4).toISOString(),
    otp: generateOTP(),
    otpVerified: false,
    trackingHistory: [
      { status: 'order_placed', time: new Date(Date.now() - 1200000).toISOString(), location: 'Online' }
    ],
    coordinates: { lat: 6.2104, lng: 7.0669 }
  }
]

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(mockOrders)
  const [activeOrder, setActiveOrder] = useState(null)

  const createOrder = (orderData) => {
    // Parse weight string → numeric kg for the aggregation layer
    const rawWeight = orderData.weight ?? '0 kg'
    const weightMatch = String(rawWeight).match(/[\d.]+/)
    const weightKg = weightMatch ? parseFloat(weightMatch[0]) : 0

    const newOrder = {
      id: `ORD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      status: 'pending',
      ...orderData,
      weightKg,
      volumeLitres: weightKg * 2,   // heuristic until volume input exists
      otp: generateOTP(),
      otpVerified: false,
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 3600000 * 4).toISOString(),
      trackingHistory: [
        { status: 'order_placed', time: new Date().toISOString(), location: 'Online' }
      ]
    }
    
    setOrders([newOrder, ...orders])
    return newOrder
  }

  const updateOrderStatus = (orderId, status, location = null) => {
    setOrders(orders.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          status,
          trackingHistory: [
            ...order.trackingHistory,
            { status, time: new Date().toISOString(), location: location || 'In Transit' }
          ]
        }
      }
      return order
    }))
  }

  const verifyOTP = (orderId, otp) => {
    const order = orders.find(o => o.id === orderId)
    if (order && order.otp === otp) {
      setOrders(orders.map(o => 
        o.id === orderId 
          ? { ...o, otpVerified: true, status: 'delivered' }
          : o
      ))
      return { success: true, message: 'Delivery verified successfully!' }
    }
    return { success: false, message: 'Invalid verification code' }
  }

  const getOrderById = (orderId) => orders.find(o => o.id === orderId)

  const value = {
    orders,
    activeOrder,
    setActiveOrder,
    createOrder,
    updateOrderStatus,
    verifyOTP,
    getOrderById
  }

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export const useOrder = () => useContext(OrderContext)
