import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Package, 
  MapPin, 
  Shield, 
  Clock, 
  Truck, 
  MessageCircle,
  ChevronRight,
  Star,
  Phone,
  Mail,
  Globe,
  Send,
  Share2
} from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Secure OTP Verification',
    description: 'Strong OTP system ensures safe handover. Customer and rider both have matching codes for verification.'
  },
  {
    icon: MapPin,
    title: 'Live Location Tracking',
    description: 'Track your package in real-time with our advanced GPS tracking system. Know exactly where your delivery is.'
  },
  {
    icon: MessageCircle,
    title: 'Direct Communication',
    description: 'Chat directly with your delivery agent. Get instant updates and coordinate deliveries seamlessly.'
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Same-day delivery within major cities. Express options available for urgent deliveries.'
  },
  {
    icon: Truck,
    title: 'Nationwide Coverage',
    description: 'We deliver to all 36 states in Nigeria. Strong presence in Lagos, Abuja, Port Harcourt, and Kano.'
  },
  {
    icon: Package,
    title: 'E-commerce Integration',
    description: 'Perfect for online stores. API integration available for seamless order management.'
  }
]

const stats = [
  { value: '50K+', label: 'Deliveries' },
  { value: '36', label: 'States Covered' },
  { value: '4.8', label: 'Rating' },
  { value: '99%', label: 'Success Rate' }
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Fashion Store Owner',
    content: 'JDS has transformed my business. Fast, reliable, and the OTP system gives my customers peace of mind.',
    rating: 5
  },
  {
    name: 'Emmanuel Okonkwo',
    role: 'Electronics Vendor',
    content: 'The live tracking feature is amazing. I can monitor all my deliveries from one dashboard. Highly recommended!',
    rating: 5
  },
  {
    name: 'Amina Yusuf',
    role: 'Regular Customer',
    content: 'Best delivery service in Lagos. Riders are professional and the chat feature makes communication so easy.',
    rating: 5
  }
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20">
                <Package className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">JDS</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#coverage" className="text-gray-600 hover:text-gray-900 transition-colors">Coverage</a>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900 transition-colors">Reviews</a>
              <Link to="/login" className="text-gray-600 hover:text-gray-900 transition-colors">Sign In</Link>
              <Link 
                to="/signup" 
                className="bg-red-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4 fill-red-700" />
                Nigeria's #1 Delivery Service
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Fast & Secure <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700">
                  Nationwide Delivery
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience the future of logistics with OTP verification, live tracking, 
                and seamless communication. We deliver to all 36 states in Nigeria.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/signup"
                  className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-red-700 transition-all shadow-xl shadow-red-600/20 hover:scale-105"
                >
                  Start Shipping Now
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/track"
                  className="inline-flex items-center gap-2 bg-white text-gray-900 border-2 border-gray-200 px-8 py-4 rounded-2xl font-semibold hover:border-red-600 hover:text-red-600 transition-all"
                >
                  Track Package
                </Link>
              </div>
              <div className="mt-12 flex items-center gap-8">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
              <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow delay-1000"></div>
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop" 
                alt="Delivery service"
                className="relative rounded-3xl shadow-2xl w-full object-cover h-[500px]"
              />
              {/* Floating Cards */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">OTP Verified</p>
                    <p className="text-sm text-gray-500">Secure handover</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Live Tracking</p>
                    <p className="text-sm text-gray-500">Real-time updates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose JDS?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine cutting-edge technology with reliable logistics to deliver an unmatched experience.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div 
                  key={index} 
                  className="group p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-red-600/20">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section id="coverage" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Nationwide Coverage</h2>
              <p className="text-xl text-gray-300 mb-8">
                From Lagos to Kano, Port Harcourt to Maiduguri - we deliver to every state in Nigeria. 
                Our strong network ensures your packages reach their destination safely and on time.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['Lagos', 'Abuja', 'Kano', 'Port Harcourt', 'Ibadan', 'Kaduna', 'Enugu', 'Benin'].map((city) => (
                  <div key={city} className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <span>{city}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&h=400&fit=crop" 
                alt="Nigeria map"
                className="rounded-3xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Trusted by thousands of businesses and customers nationwide</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{testimonial.content}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Shipping?</h2>
          <p className="text-xl text-red-100 mb-8">
            Join thousands of businesses and customers who trust JDS for their logistics needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/signup"
              className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all shadow-xl"
            >
              Create Free Account
              <ChevronRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/login"
              className="inline-flex items-center gap-2 bg-red-700 text-white border-2 border-red-400 px-8 py-4 rounded-2xl font-semibold hover:bg-red-800 transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">JDS</span>
              </Link>
              <p className="text-gray-400">Nationwide delivery with OTP verification and live tracking.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
                <li><Link to="/signup" className="hover:text-white transition-colors">Sign Up</Link></li>
                <li><Link to="/track" className="hover:text-white transition-colors">Track Package</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+234 800 JDS DL</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>support@jds.ng</span>
                </li>
              </ul>
              <div className="flex gap-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Send className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Share2 className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 JDS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
