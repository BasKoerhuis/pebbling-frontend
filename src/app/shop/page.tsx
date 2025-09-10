'use client'

import { useState, useEffect } from 'react'
import { ShoppingCartIcon, PlusIcon, MinusIcon, XMarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import Image from 'next/image'
import api from '../../lib/api'

// ✨ IMPORTEER DE NIEUWE NAVIGATIE COMPONENT
import Navigation from '../../components/Navigation'

// ✨ 13 CATEGORIEËN
const categories = [
  { id: 'all', name: 'Alle Pebbles', emoji: '🎁' },
  { id: 'duurzaam', name: 'Duurzaam', emoji: '🌱' },
  { id: 'gezond-vitaal', name: 'Gezond & Vitaal', emoji: '🥗' },
  { id: 'reizen-belevenissen', name: 'Reizen & Belevenissen', emoji: '✈️' },
  { id: 'cultuur-film', name: 'Cultuur & Film', emoji: '🎬' },
  { id: 'fysiek', name: 'Fysiek', emoji: '🏋️' },
  { id: 'mode', name: 'Mode', emoji: '👕' },
  { id: 'beauty-wellness', name: 'Beauty & Wellness', emoji: '💆' },
  { id: 'kroeg', name: 'Kroeg', emoji: '🍺' },
  { id: 'huis-tuin', name: 'Huis & Tuin', emoji: '🏡' },
  { id: 'baby-kind', name: 'Baby & Kind', emoji: '🧸' },
  { id: 'lezen', name: 'Lezen', emoji: '📚' },
  { id: 'streaming-gaming', name: 'Streaming & Gaming', emoji: '🎮' },
  { id: 'eten-drinken', name: 'Eten & Drinken', emoji: '🍕' },
  // Fallback voor oude categorieën
  { id: 'drinks', name: 'Kroeg', emoji: '🍺' },
  { id: 'food', name: 'Eten & Drinken', emoji: '🍕' },
  { id: 'entertainment', name: 'Cultuur & Film', emoji: '🎬' },
  { id: 'lifestyle', name: 'Mode', emoji: '👕' }
]

interface GiftType {
  id: number
  name: string
  emoji: string
  description: string
  price: number
  category: string
  active: boolean
}

interface CartItem extends GiftType {
  quantity: number
}

interface GiftCardProps {
  gift: GiftType
  onAddToCart: (gift: GiftType) => void
  onRemoveFromCart: (giftId: number) => void
  quantity: number
  categoryInfo: any
  featured?: boolean
}

function GiftCard({ gift, onAddToCart, onRemoveFromCart, quantity, categoryInfo, featured = false }: GiftCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-lg border-2 border-gray-200 p-6 hover:shadow-xl hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-1 ${
      featured ? 'ring-2 ring-blue-200 border-blue-300' : ''
    }`}>
      {featured && (
        <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
          ⭐ Populair
        </div>
      )}
      
      <div className="text-center mb-6">
        <div className="text-4xl mb-4">{gift.emoji}</div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{gift.name}</h3>
        <p className="text-gray-600 text-sm mb-3 leading-relaxed">{gift.description}</p>
        
        {/* Categorie Badge */}
        <div className="inline-flex items-center gap-2 text-xs text-gray-700 bg-gray-100 px-3 py-1 rounded-full border border-gray-200 mb-3">
          <span>{categoryInfo.emoji}</span>
          <span className="font-medium">{categoryInfo.name}</span>
        </div>

        {/* Spaarpot Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
          <p className="text-xs text-blue-800 font-medium">
            💡 Wordt omgezet naar <strong>{categoryInfo.name.toLowerCase()}-tegoed</strong>
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between mb-6">
        <span className="text-2xl font-bold text-gray-900">€{gift.price.toFixed(2)}</span>
      </div>
      
      {quantity > 0 ? (
        <div className="flex items-center justify-center space-x-4 bg-gray-50 rounded-xl p-3 border border-gray-200">
          <button
            onClick={() => onRemoveFromCart(gift.id)}
            className="bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition-all duration-200 transform hover:scale-110 shadow-md"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
          <span className="text-xl font-bold text-gray-900 min-w-[3rem] text-center">{quantity}</span>
          <button
            onClick={() => onAddToCart(gift)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 transition-all duration-200 transform hover:scale-110 shadow-md"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => onAddToCart(gift)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
        >
          🛒 Toevoegen
        </button>
      )}
    </div>
  )
}

export default function ShopPage() {
  const [gifts, setGifts] = useState<GiftType[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('') // 🆕 NIEUWE SEARCH STATE
  const [showCart, setShowCart] = useState(false)
  const [purchasing, setPurchasing] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    checkAuthAndLoadGifts()
  }, [])

  const checkAuthAndLoadGifts = async () => {
    try {
      const authenticated = api.isAuthenticated()
      setIsAuthenticated(authenticated)
      await loadGifts()
    } catch (err) {
      console.error('Error loading gifts:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadGifts = async () => {
    try {
      console.log('Loading gifts...')
      const response = await api.getGiftTypes()
      console.log('Gifts response:', response)
      
      // 🔧 DEDUPLICATIE: Filter duplicaten zoals iOS app doet
      const allGifts = response.gifts || []
      console.log('Raw gifts from API:', allGifts.length)
      
      // Dedupliceer op basis van naam + category + price (unieke combinatie)
      const uniqueGifts = allGifts.filter((gift, index, array) => {
        return array.findIndex(g => 
          g.name === gift.name && 
          g.category === gift.category && 
          g.price === gift.price
        ) === index
      })
      
      console.log('Unique gifts after deduplication:', uniqueGifts.length)
      console.log('Removed duplicates:', allGifts.length - uniqueGifts.length)
      
      setGifts(uniqueGifts)
    } catch (error) {
      console.error('Error loading gifts:', error)
    }
  }

  const handleDemoLogin = async () => {
    try {
      await api.demoLogin()
      setIsAuthenticated(true)
    } catch (err) {
      alert('❌ Login mislukt. Is de backend server actief?')
    }
  }

  // 🆕 VERBETERDE FILTER FUNCTIE MET ZOEKEN
  const filteredGifts = gifts.filter(gift => {
    // Filter op categorie (bestaande functionaliteit)
    const categoryMatch = selectedCategory === 'all' || 
      gift.category === selectedCategory ||
      // Check old->new category mapping
      (() => {
        const categoryMap: { [key: string]: string } = {
          'drinks': 'kroeg',
          'food': 'eten-drinken', 
          'entertainment': 'cultuur-film',
          'lifestyle': 'mode'
        }
        return categoryMap[gift.category] === selectedCategory || 
               categoryMap[selectedCategory] === gift.category
      })()

    // 🆕 Filter op zoekterm (nieuwe functionaliteit)
    const searchMatch = searchTerm === '' || 
      gift.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gift.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gift.category.toLowerCase().includes(searchTerm.toLowerCase())

    return categoryMatch && searchMatch
  })

  const addToCart = (gift: GiftType) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === gift.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === gift.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevCart, { ...gift, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (giftId: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === giftId)
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map(item =>
          item.id === giftId 
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      } else {
        return prevCart.filter(item => item.id !== giftId)
      }
    })
  }

  const getCartQuantity = (giftId: number) => {
    const item = cart.find(item => item.id === giftId)
    return item ? item.quantity : 0
  }

  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0)
  const getTotalPrice = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      alert('⚠️ Je moet eerst inloggen om te kunnen kopen!')
      return
    }

    if (cart.length === 0) return

    setPurchasing(true)
    try {
      const items = cart.map(item => ({
        giftTypeId: item.id,
        quantity: item.quantity
      }))

      const response = await api.purchase(items)
      
      if (response.success) {
        setCart([])
        setShowCart(false)
        alert(`🎉 Aankoop succesvol! €${response.totalCost.toFixed(2)} uitgegeven.\n\n${response.purchased?.length || 0} cadeautje pakketten aangekocht.\n\nCheck je dashboard of keyboard voor je nieuwe pebbles!`)
      } else {
        alert(`❌ Aankoop mislukt: ${response.message || 'Onbekende fout'}`)
      }
    } catch (error: any) {
      console.error('Purchase error:', error)
      alert(`❌ Aankoop mislukt: ${error.message || 'Netwerk fout'}`)
    } finally {
      setPurchasing(false)
    }
  }

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId) || categories[0]
  }

  // 🆕 CLEAR SEARCH FUNCTIE
  const clearSearch = () => {
    setSearchTerm('')
  }

  // 🆕 SEARCH RESULTS COUNT
  const getSearchResultsText = () => {
    if (searchTerm === '' && selectedCategory === 'all') {
      return `${filteredGifts.length} pebbles beschikbaar`
    } else if (searchTerm !== '' && selectedCategory === 'all') {
      return `${filteredGifts.length} resultaten voor "${searchTerm}"`
    } else if (searchTerm === '' && selectedCategory !== 'all') {
      const categoryName = getCategoryInfo(selectedCategory).name
      return `${filteredGifts.length} pebbles in ${categoryName}`
    } else {
      const categoryName = getCategoryInfo(selectedCategory).name
      return `${filteredGifts.length} resultaten voor "${searchTerm}" in ${categoryName}`
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        {/* NIEUWE NAVIGATIE TIJDENS LOADING */}
        <Navigation 
          isAuthenticated={false}
          user={null}
          onLogin={() => {}}
          cartItems={0}
          onCartToggle={() => {}}
        />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Pebbles Shop laden...</h2>
            <p className="text-gray-600">Even geduld, we halen de nieuwste cadeautjes op!</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* ✨ GEBRUIK DE NIEUWE NAVIGATIE COMPONENT */}
      <Navigation 
        isAuthenticated={isAuthenticated}
        user={api.getUser()}
        onLogin={handleDemoLogin}
        cartItems={getTotalItems()}
        onCartToggle={() => setShowCart(!showCart)}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight flex items-center justify-center gap-4">
            <span className="text-5xl">🛒</span>
            Pebbles Shop
          </h1>
          <p className="text-lg text-gray-700 font-medium max-w-2xl mx-auto">
            Koop echte cadeautjes die je direct kunt versturen via je keyboard
          </p>

          {/* ✨ Login Reminder voor niet-ingelogde gebruikers */}
          {!isAuthenticated && (
            <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="text-2xl">⚠️</span>
                <h3 className="text-lg font-bold text-yellow-800">Je bent nog niet ingelogd</h3>
              </div>
              <p className="text-yellow-700 mb-4">
                Log in om je aankopen te kunnen doen en cadeautjes te versturen!
              </p>
              <button
                onClick={handleDemoLogin}
                className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
              >
                🔑 Demo Inloggen
              </button>
            </div>
          )}
        </div>

        {/* 🆕 ZOEKBALK SECTIE */}
        <div className="mb-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Zoek naar cadeautjes... (bijv. 'biertje', 'yoga', 'museum')"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-12 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-lg text-gray-900 placeholder-gray-400 font-medium"
              />
              {searchTerm && (
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                  <button
                    onClick={clearSearch}
                    className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
                    title="Zoekterm wissen"
                  >
                    <XMarkIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  </button>
                </div>
              )}
            </div>
            
            {/* 🆕 ZOEK TIPS */}
            {searchTerm === '' && (
              <div className="mt-3 text-center">
                <p className="text-sm text-gray-500">
                  💡 <strong>Zoektips:</strong> Zoek op naam ("biertje"), beschrijving ("yoga les") of categorie ("duurzaam")
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Categorie Filters - BESTAANDE FUNCTIONALITEIT BEHOUDEN */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Categorieën</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.slice(0, 14).map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 transform hover:scale-105 border-2 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="mr-2">{category.emoji}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* 🆕 RESULTATEN TELLER */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-xl border-2 border-gray-200 shadow-sm">
            <span className="text-2xl">🎯</span>
            <span className="font-semibold text-gray-800">{getSearchResultsText()}</span>
            {(searchTerm !== '' || selectedCategory !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                }}
                className="ml-2 text-blue-600 hover:text-blue-800 font-medium text-sm underline"
              >
                Alles tonen
              </button>
            )}
          </div>
        </div>

        {/* Gift Grid */}
        <div className="mb-16">
          <div className="min-h-[400px]">
            {filteredGifts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-lg border-2 border-gray-200">
                <div className="text-6xl mb-6">
                  {searchTerm !== '' ? '🔍' : '🎁'}
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-4">
                  {searchTerm !== '' ? 'Geen resultaten gevonden' : 'Geen pebbles gevonden'}
                </h3>
                <p className="text-gray-500 mb-8">
                  {searchTerm !== '' 
                    ? `Geen cadeautjes gevonden voor "${searchTerm}". Probeer een andere zoekterm of kies een andere categorie!`
                    : gifts.length === 0 
                      ? 'Er zijn nog geen pebbles beschikbaar. Check je backend server!' 
                      : 'Probeer een andere categorie!'}
                </p>
                {(searchTerm !== '' || selectedCategory !== 'all') && (
                  <button
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedCategory('all')
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200"
                  >
                    🔄 Alle pebbles tonen
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredGifts.map((gift, index) => (
                  <GiftCard
                    key={`${gift.id}-${gift.name}-${gift.category}-${index}`}
                    gift={gift}
                    onAddToCart={addToCart}
                    onRemoveFromCart={removeFromCart}
                    quantity={getCartQuantity(gift.id)}
                    categoryInfo={getCategoryInfo(gift.category)}
                    featured={gift.id <= 3} // Mark first few as featured
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 bg-gray-100 rounded-3xl p-6 shadow-lg border-2 border-gray-300">
            <Link
              href="/dashboard"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              📊 Naar Dashboard
            </Link>
            <Link
              href="/credits"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              💰 Bekijk Spaarpotten
            </Link>
          </div>
        </div>
      </div>

      {/* Shopping Cart Sidebar - VOLLEDIGE BESTAANDE CODE ONGEWIJZIGD */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setShowCart(false)}>
          <div 
            className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl transform transition-transform duration-300 border-l-2 border-gray-300" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b-2 border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <ShoppingCartIcon className="h-6 w-6" />
                  Winkelwagen
                </h3>
                <button 
                  onClick={() => setShowCart(false)} 
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors duration-200"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-700" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛒</div>
                  <h3 className="text-xl font-bold text-gray-700 mb-2">Winkelwagen is leeg</h3>
                  <p className="text-gray-500">Voeg cadeautjes toe om te beginnen!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{item.emoji}</span>
                          <div>
                            <h4 className="font-bold text-gray-900">{item.name}</h4>
                            <p className="text-sm text-gray-600">€{item.price.toFixed(2)} per stuk</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors duration-200"
                          >
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="font-bold text-lg min-w-[2rem] text-center">{item.quantity}</span>
                          <button
                            onClick={() => addToCart(item)}
                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-1 transition-colors duration-200"
                          >
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="font-bold text-lg text-gray-900">
                          €{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t-2 border-gray-200 p-6 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-gray-900">Totaal:</span>
                  <span className="text-2xl font-bold text-gray-900">€{getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="text-center mb-4">
                  <p className="text-gray-600 text-sm">
                    {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in winkelwagen
                  </p>
                </div>
                <button
                  onClick={handlePurchase}
                  disabled={purchasing || !isAuthenticated}
                  className={`w-full font-bold py-4 px-6 rounded-xl transition-all duration-200 transform ${
                    purchasing || !isAuthenticated
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-[1.02] active:scale-[0.98] shadow-lg'
                  }`}
                >
                  {purchasing ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                      Bezig met aankoop...
                    </span>
                  ) : !isAuthenticated ? (
                    '🔒 Log eerst in'
                  ) : (
                    `🎉 Koop voor €${getTotalPrice().toFixed(2)}`
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">🎁 Pebbling</h3>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Verstuur echte cadeautjes via je keyboard en laat ontvangers kiezen tussen direct uitgeven of opsparen in hun persoonlijke spaarpot.
            </p>
            <p className="text-gray-500 text-sm">Made with ❤️ in Nederland.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}