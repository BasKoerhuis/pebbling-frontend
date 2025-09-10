'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import api from '../../lib/api'

// ✨ IMPORTEER DE NIEUWE NAVIGATIE COMPONENT
import Navigation from '../../components/Navigation'

interface CategoryCredit {
  category: string
  credit_amount: number
  last_updated: string | null
}

interface SpendModalState {
  isOpen: boolean
  category: string
  categoryName: string
  categoryEmoji: string
  maxAmount: number
}

// 13 Categorieën
const CATEGORIES = [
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
  { id: 'eten-drinken', name: 'Eten & Drinken', emoji: '🍕' }
]

export default function CreditsPage() {
  const [credits, setCredits] = useState<CategoryCredit[]>([])
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [spendModal, setSpendModal] = useState<SpendModalState>({
    isOpen: false,
    category: '',
    categoryName: '',
    categoryEmoji: '',
    maxAmount: 0
  })
  const [spendAmount, setSpendAmount] = useState('')
  const [spending, setSpending] = useState(false)
  const [qrResult, setQrResult] = useState<{
    qrCode: string
    amount: number
    category: string
    remaining: number
  } | null>(null)

  useEffect(() => {
    checkAuthAndLoadCredits()
  }, [])

  const checkAuthAndLoadCredits = async () => {
    try {
      const authenticated = api.isAuthenticated()
      setIsAuthenticated(authenticated)
      
      if (authenticated) {
        await loadCredits()
      }
    } catch (err) {
      console.error('Auth check error:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadCredits = async () => {
    try {
      setLoading(true)
      setError(null)
      
      console.log('Loading credits...')
      
      // Probeer eerst via api.getCredits()
      try {
        const creditsData = await api.getCredits()
        console.log('Credits data via API:', creditsData)
        setCredits(creditsData.credits || [])
      } catch (apiError) {
        console.error('API getCredits error:', apiError)
        
        // Fallback naar directe API call
        try {
          const response = await fetch('http://localhost:3001/api/gifts/credits', {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
            }
          })
          
          console.log('Direct API response status:', response.status)
          
          if (response.ok) {
            const data = await response.json()
            console.log('Credits data via direct call:', data)
            setCredits(data.credits || [])
          } else {
            const errorData = await response.text()
            console.error('API error response:', errorData)
            throw new Error(`API error: ${response.status}`)
          }
        } catch (fallbackError) {
          console.error('Fallback credits error:', fallbackError)
          throw fallbackError
        }
      }
      
    } catch (err: any) {
      console.error('Credits loading error:', err)
      setError(`Kon spaarpot gegevens niet laden: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = async () => {
    try {
      await api.demoLogin()
      setIsAuthenticated(true)
      await loadCredits()
    } catch (err) {
      alert('Login mislukt. Is de backend server actief?')
    }
  }

  const openSpendModal = (category: string, amount: number) => {
    const categoryInfo = CATEGORIES.find(c => c.id === category)
    if (!categoryInfo) return

    setSpendModal({
      isOpen: true,
      category,
      categoryName: categoryInfo.name,
      categoryEmoji: categoryInfo.emoji,
      maxAmount: amount
    })
    setSpendAmount('')
  }

  const closeSpendModal = () => {
    setSpendModal({
      isOpen: false,
      category: '',
      categoryName: '',
      categoryEmoji: '',
      maxAmount: 0
    })
    setSpendAmount('')
    setQrResult(null)
  }

  const handleSpend = async () => {
    try {
      setSpending(true)
      const amount = parseFloat(spendAmount)
      
      if (amount <= 0 || amount > spendModal.maxAmount) {
        alert('Ongeldig bedrag')
        return
      }

      const response = await api.spendFromCredit(spendModal.category, amount)
      
      setQrResult({
        qrCode: response.qrCode,
        amount: response.spent,
        category: spendModal.categoryName,
        remaining: response.remainingCredit
      })
      
      // Reload credits to update balances
      await loadCredits()
      
    } catch (err: any) {
      console.error('Spend error:', err)
      alert(`Uitgeven mislukt: ${err.message}`)
    } finally {
      setSpending(false)
    }
  }

  const totalBalance = credits.reduce((sum, credit) => sum + credit.credit_amount, 0)
  const activeCredits = credits.filter(credit => credit.credit_amount > 0)
  const highestCredit = Math.max(...credits.map(c => c.credit_amount), 0)

  // Voeg ontbrekende categorieën toe met €0.00
  const allCredits = CATEGORIES.map(category => {
    const existingCredit = credits.find(c => c.category === category.id)
    return {
      ...category,
      credit_amount: existingCredit?.credit_amount || 0,
      last_updated: existingCredit?.last_updated || null
    }
  })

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
              <div className="w-full h-full border-4 border-purple-600/30 border-t-purple-600 rounded-full animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Spaarpotten laden</h2>
            <p className="text-gray-700 font-medium">Even geduld, we halen je tegoed op</p>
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
              Je moet ingelogd zijn om je spaarpotten te bekijken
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
              onClick={loadCredits}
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight flex items-center justify-center gap-4">
            <span className="text-5xl">💰</span>
            Mijn Spaarpotten
          </h1>
          <p className="text-lg text-gray-700 font-medium max-w-2xl mx-auto">
            Beheer je tegoed per categorie en geef uit met QR codes
          </p>
          
          <div className="mt-6 inline-block bg-purple-50 border-2 border-purple-200 rounded-2xl p-6">
            <div className="text-sm text-purple-700 font-semibold mb-2 uppercase tracking-wide">
              💎 Totaal Tegoed
            </div>
            <div className="text-4xl font-bold text-purple-900">€{totalBalance.toFixed(2)}</div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Actieve Spaarpotten */}
          <div className="bg-green-50 rounded-2xl p-8 shadow-lg border-2 border-green-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-2xl flex items-center justify-center border-2 border-green-300">
                <span className="text-2xl">📊</span>
              </div>
              <p className="text-sm font-bold text-green-800 mb-2 uppercase tracking-wide">
                Actieve Spaarpotten
              </p>
              <p className="text-3xl font-bold text-green-900">{activeCredits.length}</p>
              <p className="text-xs text-green-700 mt-1">Van {CATEGORIES.length} categorieën</p>
            </div>
          </div>

          {/* Gemiddeld per Pot */}
          <div className="bg-blue-50 rounded-2xl p-8 shadow-lg border-2 border-blue-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-2xl flex items-center justify-center border-2 border-blue-300">
                <span className="text-2xl">📈</span>
              </div>
              <p className="text-sm font-bold text-blue-800 mb-2 uppercase tracking-wide">
                Gemiddeld per Pot
              </p>
              <p className="text-3xl font-bold text-blue-900">
                €{activeCredits.length > 0 ? (totalBalance / activeCredits.length).toFixed(2) : '0.00'}
              </p>
              <p className="text-xs text-blue-700 mt-1">Actieve potten</p>
            </div>
          </div>

          {/* Hoogste Spaarpot */}
          <div className="bg-orange-50 rounded-2xl p-8 shadow-lg border-2 border-orange-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-2xl flex items-center justify-center border-2 border-orange-300">
                <span className="text-2xl">👑</span>
              </div>
              <p className="text-sm font-bold text-orange-800 mb-2 uppercase tracking-wide">
                Hoogste Spaarpot
              </p>
              <p className="text-3xl font-bold text-orange-900">€{highestCredit.toFixed(2)}</p>
              <p className="text-xs text-orange-700 mt-1">Maximum in één categorie</p>
            </div>
          </div>
        </div>

        {/* Spaarpotten Grid */}
        <div className="bg-purple-50 rounded-3xl shadow-lg border-2 border-purple-200 overflow-hidden">
          <div className="p-8 border-b-2 border-purple-200 bg-purple-100">
            <h2 className="text-2xl font-bold text-purple-900 flex items-center gap-3">
              <span className="text-2xl">💰</span>
              Alle Categorieën
            </h2>
            <p className="text-purple-700 font-medium mt-2">
              Bekijk je tegoed per categorie en geef uit met QR codes
            </p>
          </div>
          
          <div className="p-8">
            {allCredits.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-2xl flex items-center justify-center border-2 border-purple-300">
                  <span className="text-2xl opacity-60">💰</span>
                </div>
                <h3 className="text-lg font-bold text-purple-900 mb-2">
                  Geen spaarpotten gevonden
                </h3>
                <p className="text-purple-700">
                  Ontvang pebbles om tegoed op te bouwen
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {allCredits.map((credit, index) => (
                  <div
                    key={`credit-${credit.id}-${index}`}
                    className={`bg-white p-6 rounded-xl border-2 transition-all duration-200 shadow-md ${
                      credit.credit_amount > 0 
                        ? 'border-green-200 hover:border-green-300 hover:shadow-lg' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-4">{credit.emoji}</div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{credit.name}</h3>
                      
                      <div className={`text-3xl font-bold mb-4 ${
                        credit.credit_amount > 0 ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        €{credit.credit_amount.toFixed(2)}
                      </div>
                      
                      {credit.credit_amount > 0 ? (
                        <button
                          onClick={() => openSpendModal(credit.id, credit.credit_amount)}
                          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                        >
                          💳 Uitgeven
                        </button>
                      ) : (
                        <div className="w-full bg-gray-100 text-gray-500 font-medium py-3 px-4 rounded-xl">
                          Geen tegoed
                        </div>
                      )}
                      
                      {credit.last_updated && (
                        <p className="text-xs text-gray-500 mt-3">
                          Laatste update: {new Date(credit.last_updated).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-8 border-2 border-blue-200">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center border-2 border-blue-300">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">Hoe werken spaarpotten?</h3>
              <div className="space-y-3 text-blue-800">
                <div className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                  <span>Ontvang cadeautjes van vrienden via de app</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                  <span>Kies "Toevoegen aan tegoed" bij het claimen</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                  <span>Tap "Uitgeven" om een QR-code te genereren</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center text-xs font-bold">4</span>
                  <span>Scan de QR-code bij deelnemende partners</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 bg-gray-100 rounded-3xl p-6 shadow-lg border-2 border-gray-300">
            <Link
              href="/shop"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              🛒 Naar Shop
            </Link>
            <Link
              href="/dashboard"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              📊 Naar Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Spend Modal */}
      {spendModal.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 border-2 border-gray-200">
            {!qrResult ? (
              <>
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{spendModal.categoryEmoji}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Uitgeven uit {spendModal.categoryName}
                  </h3>
                  <p className="text-gray-600">
                    Beschikbaar: €{spendModal.maxAmount.toFixed(2)}
                  </p>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Bedrag om uit te geven
                  </label>
                  <input
                    type="number"
                    value={spendAmount}
                    onChange={(e) => setSpendAmount(e.target.value)}
                    max={spendModal.maxAmount}
                    min={0.01}
                    step={0.01}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    placeholder="0.00"
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={closeSpendModal}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-4 rounded-xl transition-all duration-200"
                  >
                    Annuleren
                  </button>
                  <button
                    onClick={handleSpend}
                    disabled={spending || !spendAmount || parseFloat(spendAmount) <= 0}
                    className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200"
                  >
                    {spending ? 'Bezig...' : 'QR Genereren'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">✅</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    QR Code Gegenereerd!
                  </h3>
                  <p className="text-gray-600">
                    €{qrResult.amount.toFixed(2)} uit {qrResult.category}
                  </p>
                </div>
                
                <div className="bg-gray-100 p-4 rounded-xl mb-6 text-center">
                  <div className="text-6xl mb-4">📱</div>
                  <p className="text-gray-600 font-medium">
                    QR Code: {qrResult.qrCode}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Resterend tegoed: €{qrResult.remaining.toFixed(2)}
                  </p>
                </div>
                
                <button
                  onClick={closeSpendModal}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200"
                >
                  Sluiten
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}