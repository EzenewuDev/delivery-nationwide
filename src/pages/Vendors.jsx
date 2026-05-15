import React, { useState } from 'react'
import { 
  Search, 
  MapPin, 
  Star, 
  Store, 
  Package, 
  Clock, 
  ChevronRight,
  Filter,
  TrendingUp
} from 'lucide-react'

const mockVendors = [
  {
    id: 1,
    name: 'Lagos Express Logistics',
    type: 'Logistics',
    rating: 4.8,
    reviews: 1250,
    location: 'Ikeja, Lagos',
    deliveries: '50K+',
    onTime: '98%',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=150&fit=crop',
    services: ['Same-day', 'Express', 'Bulk'],
    active: true
  },
  {
    id: 2,
    name: 'Swift Delivery NG',
    type: 'E-commerce',
    rating: 4.6,
    reviews: 890,
    location: 'Victoria Island, Lagos',
    deliveries: '30K+',
    onTime: '95%',
    image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=200&h=150&fit=crop',
    services: ['Standard', 'Express', 'COD'],
    active: true
  },
  {
    id: 3,
    name: 'Abuja Connect',
    type: 'Interstate',
    rating: 4.9,
    reviews: 650,
    location: 'Central Business District, Abuja',
    deliveries: '25K+',
    onTime: '97%',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=200&h=150&fit=crop',
    services: ['Interstate', 'Bulk', 'Warehousing'],
    active: true
  },
  {
    id: 4,
    name: 'Port Harcourt FastTrack',
    type: 'Local',
    rating: 4.5,
    reviews: 420,
    location: 'Trans Amadi, Port Harcourt',
    deliveries: '15K+',
    onTime: '93%',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=200&h=150&fit=crop',
    services: ['Same-day', 'Standard'],
    active: true
  },
  {
    id: 5,
    name: 'Kano Swift Logistics',
    type: 'Logistics',
    rating: 4.7,
    reviews: 380,
    location: 'Kano Municipal',
    deliveries: '12K+',
    onTime: '96%',
    image: 'https://images.unsplash.com/photo-1565106430482-03f3e0c7e3d2?w=200&h=150&fit=crop',
    services: ['Express', 'Interstate', 'Bulk'],
    active: false
  }
]

export default function Vendors() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const filteredVendors = mockVendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === 'all' || vendor.type.toLowerCase() === filter.toLowerCase()
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Delivery Partners</h2>
          <p className="text-gray-500 mt-1">Browse our trusted network of delivery vendors</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vendors by name or location..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5" />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="logistics">Logistics</option>
            <option value="e-commerce">E-commerce</option>
            <option value="local">Local</option>
            <option value="interstate">Interstate</option>
          </select>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100">
          <p className="text-2xl font-bold text-gray-900">50+</p>
          <p className="text-sm text-gray-500">Active Vendors</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100">
          <p className="text-2xl font-bold text-gray-900">36</p>
          <p className="text-sm text-gray-500">States Covered</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100">
          <p className="text-2xl font-bold text-gray-900">4.7</p>
          <p className="text-sm text-gray-500">Avg. Rating</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100">
          <p className="text-2xl font-bold text-gray-900">98%</p>
          <p className="text-sm text-gray-500">On-Time Rate</p>
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((vendor) => (
          <div 
            key={vendor.id} 
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="relative h-40">
              <img 
                src={vendor.image} 
                alt={vendor.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-lg">{vendor.name}</h3>
                <div className="flex items-center gap-2 text-white/90 text-sm">
                  <MapPin className="w-4 h-4" />
                  {vendor.location}
                </div>
              </div>
              {vendor.active && (
                <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  Active
                </div>
              )}
            </div>
            
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                    {vendor.type}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-gray-900">{vendor.rating}</span>
                  <span className="text-gray-500 text-sm">({vendor.reviews})</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Deliveries</p>
                    <p className="font-semibold text-gray-900">{vendor.deliveries}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">On-time</p>
                    <p className="font-semibold text-gray-900">{vendor.onTime}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {vendor.services.map((service) => (
                  <span 
                    key={service} 
                    className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded"
                  >
                    {service}
                  </span>
                ))}
              </div>

              <button className="w-full py-2.5 border-2 border-red-600 text-red-600 rounded-xl font-medium hover:bg-red-600 hover:text-white transition-colors flex items-center justify-center gap-2">
                <Store className="w-4 h-4" />
                View Partner
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Partner CTA */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Become a Partner</h3>
            <p className="text-gray-300">
              Join our network of delivery partners and grow your business with JDS
            </p>
          </div>
          <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors flex items-center gap-2 whitespace-nowrap">
            <TrendingUp className="w-5 h-5" />
            Apply Now
          </button>
        </div>
      </div>
    </div>
  )
}
