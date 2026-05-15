import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('deliveryUser')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password, userType = 'customer') => {
    // Simulate API call
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0],
      userType, // 'customer', 'rider', 'vendor'
      avatar: null,
      phone: '+234' + Math.floor(Math.random() * 1000000000),
      location: 'Lagos, Nigeria',
      joinedAt: new Date().toISOString(),
      rating: userType === 'rider' ? 4.8 : null,
      totalDeliveries: userType === 'rider' ? 156 : null,
      verified: true
    }
    
    setUser(mockUser)
    localStorage.setItem('deliveryUser', JSON.stringify(mockUser))
    return mockUser
  }

  const signup = async (name, email, password, phone, userType = 'customer') => {
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      userType,
      avatar: null,
      phone,
      location: 'Lagos, Nigeria',
      joinedAt: new Date().toISOString(),
      rating: null,
      totalDeliveries: 0,
      verified: false
    }
    
    setUser(mockUser)
    localStorage.setItem('deliveryUser', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('deliveryUser')
  }

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    localStorage.setItem('deliveryUser', JSON.stringify(updated))
  }

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
