import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { OrderProvider } from './context/OrderContext'
import { ChatProvider } from './context/ChatContext'
import { AggregationProvider } from './context/AggregationContext'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Dashboard'
import TrackOrder from './pages/TrackOrder'
import Chat from './pages/Chat'
import Profile from './pages/Profile'
import CreateOrder from './pages/CreateOrder'
import VerifyDelivery from './pages/VerifyDelivery'
import Vendors from './pages/Vendors'
import Clusters from './pages/Clusters'

function App() {
  return (
    <AuthProvider>
      <OrderProvider>
        <AggregationProvider>
          <ChatProvider>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/app" element={<Layout />}>
                <Route index element={<Navigate to="/app/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="track" element={<TrackOrder />} />
                <Route path="chat" element={<Chat />} />
                <Route path="profile" element={<Profile />} />
                <Route path="create-order" element={<CreateOrder />} />
                <Route path="verify/:orderId" element={<VerifyDelivery />} />
                <Route path="vendors" element={<Vendors />} />
                <Route path="clusters" element={<Clusters />} />
              </Route>
            </Routes>
          </ChatProvider>
        </AggregationProvider>
      </OrderProvider>
    </AuthProvider>
  )
}

export default App
