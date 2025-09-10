'use client'

import { useState } from 'react'
import { 
  QrCodeIcon, 
  CurrencyEuroIcon, 
  ChartBarIcon,
  UserGroupIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import Image from 'next/image'

const benefits = [
  {
    icon: UserGroupIcon,
    title: 'Nieuwe Klanten',
    description: 'Bereik nieuwe klanten door Pebbles in te wisselen'
  },
  {
    icon: CurrencyEuroIcon,
    title: 'Directe Uitbetaling',
    description: 'Ontvang het geld direct bij het scannen van een QR code'
  },
  {
    icon: ChartBarIcon,
    title: 'Analytics',
    description: 'Inzicht in hoeveel Pebbles je hebt ingewisseld'
  },
  {
    icon: QrCodeIcon,
    title: 'Simpel Systeem',
    description: 'Alleen een QR code scanner app nodig'
  }
]

const partnerTypes = [
  {
    emoji: '🍺🍷',
    name: 'Horeca',
    description: 'Cafés, restaurants, bars',
    examples: ['Café de Kroeg', 'Restaurant Lekker', 'Bar Central']
  },
  {
    emoji: '☕🥪',
    name: 'Eten & Drinken',
    description: 'Coffeeshops, fastfood, bakkerijen',
    examples: ['Coffee Corner', 'Bagels & Beans', 'Bakkerij Vers']
  },
  {
    emoji: '🎬🎳',
    name: 'Entertainment',
    description: 'Bioscopen, bowling, escape rooms',
    examples: ['Cinema Pathé', 'Bowling Palace', 'Escape Quest']
  },
  {
    emoji: '🛍️💐',
    name: 'Retail',
    description: 'Winkels, supermarkten, bloemisten',
    examples: ['Albert Heijn', 'Bloemen Mooi', 'Fashion Store']
  }
]

export default function PartnersPage() {
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    businessType: '',
    description: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, this would submit to API
    alert('Aanmelding verzonden! We nemen binnen 2 werkdagen contact met je op.')
    
    // Reset form
    setFormData({
      businessName: '',
      ownerName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      businessType: '',
      description: ''
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100">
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
              <Link href="/shop" className="text-gray-600 hover:text-gray-900 font-medium">
                Shop
              </Link>
              <Link href="/partners" className="text-gray-900 font-medium">
                Partners
              </Link>
              <Link href="/app" className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 font-medium">
                Download App
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Word <span className="text-blue-600">Pebbling Partner</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Sluit je aan bij ons netwerk van partners en ontvang direct geld voor elke Pebble die wordt ingewisseld bij jouw bedrijf. 
              Van cafés tot bioscopen - iedereen kan meedoen.
            </p>
            <div className="flex justify-center">
              <a href="#aanmelden" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors">
                Word Partner
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Waarom Partner Worden?</h2>
            <p className="text-xl text-gray-600">Ontdek de voordelen voor jouw bedrijf</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Hoe Werkt Het?</h2>
            <p className="text-xl text-gray-600">In 3 simpele stappen word je partner</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Aanmelden</h3>
              <p className="text-gray-600">Vul het formulier in en we controleren je aanvraag</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">App Installeren</h3>
              <p className="text-gray-600">Download onze Partner App om QR codes te scannen</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Pebbles Inwisselen</h3>
              <p className="text-gray-600">Scan QR codes en ontvang direct je geld</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welke Bedrijven Zijn Geschikt?</h2>
            <p className="text-xl text-gray-600">We werken samen met verschillende type ondernemers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnerTypes.map((type, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{type.emoji}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{type.name}</h3>
                    <p className="text-gray-600">{type.description}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  <span>Voorbeelden: </span>
                  {type.examples.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="aanmelden" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Aanmelden als Partner</h2>
            <p className="text-xl text-gray-600">Vul je bedrijfsgegevens in en we nemen contact met je op</p>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrijfsnaam *
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bijv. Café de Kroeg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Eigenaar/Contactpersoon *
                  </label>
                  <input
                    type="text"
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Je volledige naam"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="info@bedrijf.nl"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefoon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="06-12345678"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adres *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Straatnaam 123"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stad *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Amsterdam"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type Bedrijf *
                </label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selecteer bedrijfstype</option>
                  <option value="horeca">Horeca (café, restaurant, bar)</option>
                  <option value="food">Eten & Drinken (coffee, fastfood)</option>
                  <option value="entertainment">Entertainment (bioscoop, bowling)</option>
                  <option value="retail">Retail (winkel, supermarkt)</option>
                  <option value="other">Anders</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Beschrijving van je bedrijf
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Vertel ons iets over je bedrijf en waarom je partner wilt worden..."
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  Ik ga akkoord met de voorwaarden en privacyverklaring *
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Aanmelding Versturen
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <Image 
                src="/pebbling.png" 
                alt="Pebbling" 
                width={50} 
                height={50}
                className="h-6 w-auto mb-4"
              />
              <p className="text-sm">
                Het platform voor persoonlijke digitale cadeautjes via je keyboard
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/shop" className="hover:text-white transition-colors">Shop</Link></li>
                <li><Link href="/app" className="hover:text-white transition-colors">iOS App</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Partners</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/partners" className="hover:text-white transition-colors">Word Partner</Link></li>
                <li><Link href="/partners/login" className="hover:text-white transition-colors">Partner Login</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/help" className="hover:text-white transition-colors">Help</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 Pebbling. Made with ❤️ in Nederland.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}