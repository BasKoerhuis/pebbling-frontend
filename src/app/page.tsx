'use client'

import { DevicePhoneMobileIcon, QrCodeIcon, GiftIcon, SparklesIcon, HeartIcon, FireIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import Image from 'next/image'

const features = [
  {
    name: 'Verstuur via Keyboard',
    description: 'Stuur cadeautjes direct vanuit WhatsApp, Messages of elke andere app',
    icon: DevicePhoneMobileIcon,
  },
  {
    name: 'Echte Cadeautjes', 
    description: 'Geen saaie waardebonnen maar echte cadeaus: biertjes, wijntjes, bioscoopkaartjes',
    icon: GiftIcon,
  },
  {
    name: 'Makkelijk Inwisselen',
    description: 'Ontvanger scant QR code bij deelnemende partners en krijgt het cadeau',
    icon: QrCodeIcon,
  },
]

const giftCategories = [
  { emoji: '🍺', name: 'Drankjes', count: 'Bier, wijn, koffie', color: 'from-amber-400 to-orange-500' },
  { emoji: '🍕', name: 'Eten', count: 'Pizza, burgers, sushi', color: 'from-red-400 to-pink-500' },
  { emoji: '🎬', name: 'Entertainment', count: 'Bioscoop, bowling', color: 'from-purple-400 to-indigo-500' },
  { emoji: '🛍️', name: 'Lifestyle', count: 'Bloemen, cadeaubonnen', color: 'from-green-400 to-blue-500' },
]

const testimonials = [
  {
    name: "Emma",
    text: "Super makkelijk om m'n vriend een biertje te sturen vanuit WhatsApp! 🍺",
    emoji: "😍"
  },
  {
    name: "Thijs", 
    text: "Eindelijk echte cadeaus i.p.v. saaie waardebonnen. Love it!",
    emoji: "🔥"
  },
  {
    name: "Lisa",
    text: "Perfect voor spontane cadeautjes. Vrienden zijn altijd verrast!",
    emoji: "✨"
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-3">
              <Image 
                src="/pebbling.png" 
                alt="Pebbling" 
                width={100} 
                height={100}
                className="h-20 w-auto"
              />
            </Link>
            
            <div className="flex items-center space-x-8">
              <Link href="/shop" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Shop
              </Link>
              <Link href="/partners" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Partners
              </Link>
              <Link href="/app" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-700 hover:to-purple-700 font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
                Download App
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full animate-ping"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-blue-800 font-medium mb-8 animate-bounce">
              <SparklesIcon className="w-5 h-5 mr-2" />
              Nieuw: Nu beschikbaar voor iOS!
            </div>
            
            <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 mb-8">
              Verstuur echte
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
                cadeautjes
              </span>
              via je keyboard
            </h1>
            
            <p className="text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              Koop Pebbles in de shop, installeer het iOS keyboard en verras je vrienden met échte cadeaus. 
              Van biertjes tot bioscoopkaartjes - allemaal te versturen vanuit elke chat app.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/shop" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-blue-500/25">
                <GiftIcon className="w-6 h-6 inline mr-3" />
                Shop Pebbles
              </Link>
              <Link href="/app" className="border-2 border-gray-300 text-gray-900 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-gray-900 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-xl">
                <DevicePhoneMobileIcon className="w-6 h-6 inline mr-3" />
                Download iOS App
              </Link>
            </div>

            {/* Floating icons animation */}
            <div className="mt-16 relative">
              <div className="animate-bounce delay-100 absolute -top-8 left-1/4 text-4xl">🎁</div>
              <div className="animate-bounce delay-300 absolute -top-4 right-1/4 text-4xl">🍺</div>
              <div className="animate-bounce delay-500 absolute top-8 left-1/6 text-4xl">🎬</div>
              <div className="animate-bounce delay-700 absolute top-4 right-1/6 text-4xl">☕</div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-8 text-gray-400">
              <div className="flex items-center space-x-2">
                <HeartIcon className="w-6 h-6 text-red-500" />
                <span className="font-bold text-2xl text-gray-700">2.1K+</span>
                <span>Happy users</span>
              </div>
              <div className="flex items-center space-x-2">
                <FireIcon className="w-6 h-6 text-orange-500" />
                <span className="font-bold text-2xl text-gray-700">15K+</span>
                <span>Pebbles verstuurd</span>
              </div>
              <div className="flex items-center space-x-2">
                <SparklesIcon className="w-6 h-6 text-yellow-500" />
                <span className="font-bold text-2xl text-gray-700">4.9/5</span>
                <span>App Store rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Hoe werkt het?</h2>
            <p className="text-2xl text-gray-600">Drie simpele stappen naar geluk</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={feature.name} className="text-center group">
                <div className="relative mb-8">
                  <div className="flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                    <feature.icon className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-pink-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.name}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Pebble Categorieën</h2>
            <p className="text-2xl text-gray-600">Kies uit verschillende soorten cadeaus</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {giftCategories.map((category, index) => (
              <div key={index} className="group cursor-pointer">
                <div className={`bg-gradient-to-br ${category.color} rounded-3xl p-8 text-center hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="text-6xl mb-6">{category.emoji}</div>
                    <h3 className="text-2xl font-bold mb-3">{category.name}</h3>
                    <p className="text-white/90">{category.count}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Wat gebruikers zeggen</h2>
            <p className="text-2xl text-gray-600">Echte verhalen van echte mensen</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300 relative">
                <div className="absolute -top-4 left-8 text-4xl">{testimonial.emoji}</div>
                <div className="pt-6">
                  <p className="text-gray-700 text-lg mb-6 italic">"{testimonial.text}"</p>
                  <p className="text-blue-600 font-bold">- {testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/50 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-6xl font-bold text-white mb-8">
              Klaar om te beginnen?
            </h2>
            <p className="text-2xl text-blue-100 mb-12">
              Koop je eerste Pebbles en installeer het keyboard - verras iemand vandaag nog!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/shop" className="bg-white text-purple-600 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                🛒 Shop Pebbles Nu
              </Link>
              <Link href="/app" className="border-2 border-white text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/10 transition-all duration-300 transform hover:scale-105 backdrop-blur-md">
                📱 Download App
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <Image 
                src="/pebbling.png" 
                alt="Pebbling" 
                width={50} 
                height={50}
                className="h-6 w-auto mb-4"
              />
              <p className="text-gray-400 leading-relaxed">
                Het platform voor persoonlijke digitale cadeautjes via je keyboard. 
                Maak mensen blij met echte cadeaus.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 text-lg">Product</h3>
              <ul className="space-y-3">
                <li><Link href="/shop" className="hover:text-blue-400 transition-colors">Shop Pebbles</Link></li>
                <li><Link href="/app" className="hover:text-blue-400 transition-colors">iOS App</Link></li>
                <li><Link href="/dashboard" className="hover:text-blue-400 transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 text-lg">Partners</h3>
              <ul className="space-y-3">
                <li><Link href="/partners" className="hover:text-blue-400 transition-colors">Word Partner</Link></li>
                <li><Link href="/partners/login" className="hover:text-blue-400 transition-colors">Partner Login</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 text-lg">Support</h3>
              <ul className="space-y-3">
                <li><Link href="/help" className="hover:text-blue-400 transition-colors">Help</Link></li>
                <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">&copy; 2024 Pebbling. Made with ❤️ in Nederland.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}