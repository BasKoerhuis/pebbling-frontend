'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import api from '../../lib/api'

// ✨ IMPORTEER DE NIEUWE NAVIGATIE COMPONENT
import Navigation from '../../components/Navigation'

interface InventoryItem {
  id: number
  name: string
  emoji: string
  category: string
  price: number
  quantity: number
}

interface SentGift {
  id: string
  name: string
  emoji: string
  created_at: string
  status: string
}

interface ReceivedGift {
  id: number
  name: string
  emoji: string
  category: string
  quantity: number
  claimed_at: string
  sender_name: string
}

export default function DashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [sentGifts, setSentGifts] = useState<SentGift[]>([])
  const [receivedGifts, setReceivedGifts] = useState<ReceivedGift[]>([])
  const [sendingGift, setSendingGift] = useState<number | null>(null)

  useEffect(() => {
    checkAuthAndLoadData()
  }, [])

  const checkAuthAndLoadData = async () => {
    try {
      const authenticated = api.isAuthenticated()
      setIsAuthenticated(authenticated)
      
      if (authenticated) {
        await loadDashboardData()
      }
    } catch (err) {
      console.error('Auth check error:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)

      // ✅ Inventory laden (weg te geven)
      try {
        const inventoryData = await api.getInventory()
        setInventory(inventoryData.inventory || [])
      } catch (inventoryError) {
        console.error('Inventory error:', inventoryError)
        // Fallback naar directe API call
        try {
          const response = await fetch('http://localhost:3001/api/gifts/inventory', {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
            }
          })
          if (response.ok) {
            const data = await response.json()
            setInventory(data.inventory || [])
          }
        } catch (fallbackError) {
          console.error('Fallback inventory error:', fallbackError)
        }
      }

      // ✅ Received gifts laden (mijn tegoed)
      try {
        const response = await fetch('http://localhost:3001/api/gifts/received', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
          }
        })
        if (response.ok) {
          const data = await response.json()
          setReceivedGifts(data.receivedGifts || [])
        }
      } catch (receivedError) {
        console.error('Received gifts error:', receivedError)
      }

      // ✅ Sent gifts laden (verstuurde geschiedenis)
      try {
        const sentData = await api.getSentGifts()
        setSentGifts(sentData.sentGifts || [])
      } catch (sentError) {
        console.error('Sent gifts error:', sentError)
        setSentGifts([]) // Fallback to empty array
      }

    } catch (err: any) {
      console.error('Dashboard error:', err)
      setError(`Kon dashboard data niet laden: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = async () => {
    try {
      await api.demoLogin()
      setIsAuthenticated(true)
      await loadDashboardData()
    } catch (err) {
      alert('Login mislukt. Is de backend server actief?')
    }
  }

  const handleSendGift = async (giftTypeId: number, giftName: string) => {
    try {
      setSendingGift(giftTypeId)
      
      // ✅ Gebruik werkende API call
      const response = await api.sendGift(giftTypeId, undefined, `Cadeautje verstuurd via website: ${giftName}`)
      
      alert(`${response.gift.emoji} ${response.gift.name} is klaar om te versturen!\nJe kunt het nu versturen via je keyboard of een QR code laten scannen.`)
      
      // Refresh data
      await loadDashboardData()
      
    } catch (err: any) {
      console.error('Send gift error:', err)
      alert(`Versturen mislukt: ${err.message}`)
    } finally {
      setSendingGift(null)
    }
  }

  const handleDemoSetup = async () => {
    try {
      // ✅ Demo setup via API - als die route bestaat
      const response = await api.demoSetup()
      alert(`Demo setup voltooid! ${response.purchased?.length || 0} cadeautje pakketten aangekocht.`)
      await loadDashboardData()
    } catch (err: any) {
      // ✅ Fallback als demo setup niet werkt
      console.log('Demo setup not available, using alternative...')
      alert('Demo data setup niet beschikbaar. Gebruik de shop om cadeautjes te kopen!')
    }
  }

  const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const totalItems = inventory.reduce((sum, item) => sum + item.quantity, 0)
  const totalReceived = receivedGifts.reduce((sum, item) => sum + item.quantity, 0)
  const totalSent = sentGifts.length

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        {/* NIEUWE NAVIGATIE TIJDENS LOADING */}
        <Navigation 
          isAuthenticated={false}
          user={null}
          onLogin={() => {}}
        />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center bg-gray-50 p-16 rounded-3xl shadow-lg border-2 border-gray-200 max-w-md">
            <div className="w-16 h-16 mx-auto mb-8">
              <div className="w-full h-full border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Dashboard laden</h2>
            <p className="text-gray-700 font-medium">Even geduld, we halen je pebbles op</p>
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation 
          isAuthenticated={false}
          user={null}
          onLogin={handleDemoLogin}
        />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center max-w-md bg-gray-50 p-16 rounded-3xl shadow-lg border-2 border-gray-200">
            <div className="w-20 h-20 mx-auto mb-8 bg-gray-200 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Login vereist</h2>
            <p className="text-gray-700 font-medium mb-8">
              Je moet ingelogd zijn om je dashboard te bekijken
            </p>
            <div className="space-y-3">
              <button
                onClick={handleDemoLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              >
                ✨ Demo Login
              </button>
              <Link
                href="/shop"
                className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-center shadow-md"
              >
                🛒 Naar Shop
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation 
          isAuthenticated={isAuthenticated}
          user={api.getUser()}
          onLogin={handleDemoLogin}
        />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center max-w-md bg-red-50 p-16 rounded-3xl shadow-lg border-2 border-red-200">
            <div className="w-20 h-20 mx-auto mb-8 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Er ging iets mis</h2>
            <p className="text-gray-700 font-medium mb-8">{error}</p>
            <button 
              onClick={loadDashboardData}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              🔄 Opnieuw proberen
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* ✨ NIEUWE PROFESSIONELE NAVIGATIE */}
      <Navigation 
        isAuthenticated={isAuthenticated}
        user={api.getUser()}
        onLogin={handleDemoLogin}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Mijn Dashboard
          </h1>
          <p className="text-lg text-gray-700 font-medium max-w-2xl mx-auto">
            Beheer je gekochte pebbles en bekijk je ontvangen tegoed
          </p>
          <p className="text-sm text-blue-700 mt-2 font-semibold">
            Live data • Laatste sync: {new Date().toLocaleTimeString()}
          </p>
        </div>

        {/* Stats Cards met meer contrast */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {/* Mijn Tegoed */}
          <div className="bg-green-50 rounded-2xl p-8 shadow-lg border-2 border-green-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-2xl flex items-center justify-center border-2 border-green-300">
                <span className="text-2xl">💰</span>
              </div>
              <p className="text-sm font-bold text-green-800 mb-2 uppercase tracking-wide">
                Mijn Tegoed
              </p>
              <p className="text-3xl font-bold text-green-900">{totalReceived}</p>
              <p className="text-xs text-green-700 mt-1">Ontvangen pebbles</p>
            </div>
          </div>

          {/* Weg te geven */}
          <div className="bg-blue-50 rounded-2xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-2xl flex items-center justify-center border-2 border-blue-300">
                <span className="text-2xl">🎁</span>
              </div>
              <p className="text-sm font-bold text-blue-800 mb-2 uppercase tracking-wide">
                Weg te geven
              </p>
              <p className="text-3xl font-bold text-blue-900">{totalItems}</p>
              <p className="text-xs text-blue-700 mt-1">Gekochte pebbles</p>
            </div>
          </div>
          
          {/* Verstuurd */}
          <div className="bg-purple-50 rounded-2xl p-8 shadow-lg border-2 border-purple-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-2xl flex items-center justify-center border-2 border-purple-300">
                <span className="text-2xl">📤</span>
              </div>
              <p className="text-sm font-bold text-purple-800 mb-2 uppercase tracking-wide">
                Verstuurd
              </p>
              <p className="text-3xl font-bold text-purple-900">{totalSent}</p>
              <p className="text-xs text-purple-700 mt-1">Verstuurde pebbles</p>
            </div>
          </div>
          
          {/* Totale Waarde */}
          <div className="bg-orange-50 rounded-2xl p-8 shadow-lg border-2 border-orange-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-2xl flex items-center justify-center border-2 border-orange-300">
                <span className="text-2xl">💎</span>
              </div>
              <p className="text-sm font-bold text-orange-800 mb-2 uppercase tracking-wide">
                Totale Waarde
              </p>
              <p className="text-3xl font-bold text-orange-900">€{totalValue.toFixed(2)}</p>
              <p className="text-xs text-orange-700 mt-1">Van gekochte pebbles</p>
            </div>
          </div>
        </div>

        {/* Content Grid - Drie duidelijke secties */}
        <div className="space-y-12">
          {/* 1. Weg te geven (Gekochte Pebbles) */}
          <div className="bg-blue-50 rounded-3xl shadow-lg border-2 border-blue-200 overflow-hidden">
            <div className="p-8 border-b-2 border-blue-200 bg-blue-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-200 rounded-xl flex items-center justify-center border-2 border-blue-300">
                    <span className="text-xl">🎁</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-blue-900">
                      Weg te geven
                    </h2>
                    <p className="text-blue-700 font-medium">Gekochte pebbles die je kunt versturen</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-blue-800 font-bold text-lg">
                    {totalItems} items
                  </div>
                  <button
                    onClick={handleDemoSetup}
                    className="bg-blue-200 hover:bg-blue-300 text-blue-800 font-bold px-4 py-2 rounded-xl transition-colors duration-200 text-sm border-2 border-blue-300"
                  >
                    ✨ Demo Data
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              {inventory.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-2xl flex items-center justify-center border-2 border-blue-300">
                    <span className="text-2xl opacity-60">🎁</span>
                  </div>
                  <h3 className="text-lg font-bold text-blue-900 mb-2">
                    Geen pebbles om weg te geven
                  </h3>
                  <p className="text-blue-700 mb-6">
                    Ga naar de shop om pebbles te kopen
                  </p>
                  <Link
                    href="/shop"
                    className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                  >
                    🛒 Naar Shop
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {inventory.map((item, index) => (
                    <div
                      key={`inventory-${item.id}-${item.name}-${index}`}
                      className="bg-white p-6 rounded-xl border-2 border-blue-200 hover:border-blue-300 transition-all duration-200 shadow-md"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-200">
                          <span className="text-xl">{item.emoji}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-blue-900">{item.name}</h3>
                          <p className="text-sm text-blue-600">
                            €{item.price.toFixed(2)} • {item.quantity}x beschikbaar
                          </p>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleSendGift(item.id, item.name)}
                        disabled={sendingGift === item.id || item.quantity === 0}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold px-4 py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none text-sm shadow-lg"
                      >
                        {sendingGift === item.id ? 'Versturen...' : '📤 Verstuur via Website'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 2. Ontvangen Pebbles */}
          <div className="bg-green-50 rounded-3xl shadow-lg border-2 border-green-200 overflow-hidden">
            <div className="p-8 border-b-2 border-green-200 bg-green-100">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-200 rounded-xl flex items-center justify-center border-2 border-green-300">
                  <span className="text-xl">💝</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-green-900">
                    Ontvangen Pebbles
                  </h2>
                  <p className="text-green-700 font-medium">Cadeautjes die je hebt ontvangen van vrienden</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              {receivedGifts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-2xl flex items-center justify-center border-2 border-green-300">
                    <span className="text-2xl opacity-60">💰</span>
                  </div>
                  <h3 className="text-lg font-bold text-green-900 mb-2">
                    Nog geen tegoed ontvangen
                  </h3>
                  <p className="text-green-700">
                    Vraag vrienden om je pebbles te sturen!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {receivedGifts.map((gift, index) => (
                    <div
                      key={`received-${gift.id}-${gift.sender_name}-${index}`}
                      className="bg-white p-6 rounded-xl border-2 border-green-200 hover:border-green-300 transition-all duration-200 shadow-md"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center border border-green-200">
                          <span className="text-xl">{gift.emoji}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-green-900">{gift.name}</h3>
                          <p className="text-sm text-green-600">
                            {gift.quantity}x van {gift.sender_name}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-green-600">
                        Ontvangen: {new Date(gift.claimed_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. Verstuurde Geschiedenis */}
          <div className="bg-purple-50 rounded-3xl shadow-lg border-2 border-purple-200 overflow-hidden">
            <div className="p-8 border-b-2 border-purple-200 bg-purple-100">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-200 rounded-xl flex items-center justify-center border-2 border-purple-300">
                  <span className="text-xl">📋</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-purple-900">
                    Verstuurde Geschiedenis
                  </h2>
                  <p className="text-purple-700 font-medium">Overzicht van je verstuurde pebbles</p>
                </div>
              </div>
            </div>
            
            <div className="p-8">
              {sentGifts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-2xl flex items-center justify-center border-2 border-purple-300">
                    <span className="text-2xl opacity-60">📤</span>
                  </div>
                  <h3 className="text-lg font-bold text-purple-900 mb-2">
                    Nog geen pebbles verstuurd
                  </h3>
                  <p className="text-purple-700">
                    Begin met versturen vanuit je inventaris!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sentGifts.slice(0, 5).map((item, index) => (
                    <div key={`sent-${item.id}-${item.created_at}-${index}`} className="bg-white rounded-xl shadow-sm border border-purple-200 p-4 hover:shadow-md transition-all duration-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-2xl">{item.emoji}</span>
                          <div>
                            <h4 className="font-semibold text-purple-900">{item.name}</h4>
                            <p className="text-sm text-purple-600">
                              Status: <span className="capitalize font-medium">{item.status}</span>
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-purple-500">
                            {new Date(item.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {sentGifts.length > 5 && (
                    <div className="text-center pt-4">
                      <p className="text-purple-500">
                        En nog {sentGifts.length - 5} meer verstuurde pebbles...
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-gray-100 rounded-3xl p-6 shadow-lg border-2 border-gray-300">
            <Link
              href="/shop"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              🛒 Naar Shop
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
    </div>
  )
}