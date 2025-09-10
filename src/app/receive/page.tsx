'use client'

import { useState, useEffect } from 'react'
import { 
  GiftIcon, 
  QrCodeIcon, 
  WalletIcon,
  CreditCardIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  HeartIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import Image from 'next/image'

interface GiftInfo {
  name: string
  emoji: string
  quantity: number
  category: string
  value: number
}

interface ClaimResult {
  success: boolean
  gift: GiftInfo
  sender: string
  choice: 'spend' | 'save'
  spendQR?: string
  spendValue?: number
  addedToSpaarpot?: boolean
}

const getCategoryName = (category: string) => {
  const categoryMap: { [key: string]: string } = {
    'kroeg': 'Kroeg',
    'eten-drinken': 'Eten & Drinken',
    'cultuur-film': 'Cultuur & Film',
    'duurzaam': 'Duurzaam',
    'gezond-vitaal': 'Gezond & Vitaal',
    'reizen-belevenissen': 'Reizen & Belevenissen',
    'fysiek': 'Fysiek',
    'mode': 'Mode',
    'beauty-wellness': 'Beauty & Wellness',
    'huis-tuin': 'Huis & Tuin',
    'baby-kind': 'Baby & Kind',
    'lezen': 'Lezen',
    'streaming-gaming': 'Streaming & Gaming'
  }
  return categoryMap[category] || category
}

const getCategoryEmoji = (category: string) => {
  const emojiMap: { [key: string]: string } = {
    'kroeg': '🍺',
    'eten-drinken': '🍕',
    'cultuur-film': '🎬',
    'duurzaam': '🌱',
    'gezond-vitaal': '🥗',
    'reizen-belevenissen': '✈️',
    'fysiek': '🏋️',
    'mode': '👕',
    'beauty-wellness': '💆',
    'huis-tuin': '🏡',
    'baby-kind': '🧸',
    'lezen': '📚',
    'streaming-gaming': '🎮'
  }
  return emojiMap[category] || '🎁'
}

export default function ReceiveGiftPage() {
  const [transactionId, setTransactionId] = useState('')
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'input' | 'choice' | 'result'>('input')
  const [giftInfo, setGiftInfo] = useState<GiftInfo | null>(null)
  const [senderName, setSenderName] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ClaimResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Check for URL parameters on load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const tid = urlParams.get('tid')
    if (tid) {
      setTransactionId(tid)
    }
  }, [])

  const validateGift = async () => {
    if (!transactionId || !email) {
      setError('❌ Vul alle velden in')
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      // First validate the gift exists and get info
      const checkResponse = await fetch(`/api/claims/check/${transactionId}`)
      
      if (!checkResponse.ok) {
        const error = await checkResponse.json()
        throw new Error(error.error || 'Cadeau niet gevonden')
      }

      const checkData = await checkResponse.json()
      setGiftInfo({
        name: checkData.gift.name,
        emoji: checkData.gift.emoji,
        quantity: checkData.gift.quantity || 1,
        category: checkData.gift.category,
        value: checkData.gift.price * (checkData.gift.quantity || 1)
      })
      setSenderName(checkData.sender || 'Onbekende afzender')
      setStep('choice')

    } catch (error: any) {
      console.error('Validation error:', error)
      setError(error.message || 'Er is een fout opgetreden bij het valideren van je cadeau')
    } finally {
      setLoading(false)
    }
  }

  const claimGift = async (choice: 'spend' | 'save') => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/gifts/claim-gift', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          transactionId,
          email,
          choice
        })
      })

      if (response.ok) {
        const data: ClaimResult = await response.json()
        setResult(data)
        setStep('result')
      } else {
        const error = await response.json()
        throw new Error(error.error || 'Fout bij claimen')
      }

    } catch (error: any) {
      console.error('Claim error:', error)
      setError(error.message || 'Er is een fout opgetreden bij het claimen van je cadeau')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <Image 
                src="/pebbling.png" 
                alt="Pebbling" 
                width={100} 
                height={100}
                className="h-20 w-auto drop-shadow-md"
              />
            </Link>
            
            <div className="flex items-center space-x-6">
              <Link href="/shop" className="text-gray-800 hover:text-purple-600 font-bold text-lg transition-colors">
                Shop
              </Link>
              <div className="text-purple-900 font-black text-lg">🎁 Cadeau Ontvangen</div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 border-2 border-gray-200">
          
          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl flex items-center gap-3">
              <ExclamationTriangleIcon className="w-6 h-6 text-red-600" />
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          )}

          {/* Step 1: Input */}
          {step === 'input' && (
            <div className="text-center">
              <div className="text-6xl mb-6">🎁</div>
              <h1 className="text-3xl font-black text-gray-900 mb-4">
                Cadeau Ontvangen!
              </h1>
              <p className="text-gray-600 mb-8 text-lg">
                Vul je gegevens in om je cadeau te claimen
              </p>

              <div className="space-y-6">
                <div className="text-left">
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Transaction ID
                  </label>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                    placeholder="GIFT-1234567890-ABC"
                  />
                </div>

                <div className="text-left">
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Je email adres
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                    placeholder="jouw@email.com"
                  />
                </div>

                <button
                  onClick={validateGift}
                  disabled={loading || !transactionId || !email}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center gap-3 shadow-lg transform hover:scale-105"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full" />
                      Valideren...
                    </>
                  ) : (
                    <>
                      <GiftIcon className="w-6 h-6" />
                      Cadeau Claimen
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Choice */}
          {step === 'choice' && giftInfo && (
            <div className="text-center">
              <div className="text-6xl mb-4">{giftInfo.emoji}</div>
              <h1 className="text-2xl font-black text-gray-900 mb-4">
                Je hebt {giftInfo.quantity}x {giftInfo.name} gekregen!
              </h1>
              <div className="flex items-center justify-center gap-2 text-purple-600 mb-8">
                <HeartIcon className="w-5 h-5" />
                <span className="font-bold text-lg">Van {senderName}</span>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-8 border-2 border-purple-200">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="text-2xl">{getCategoryEmoji(giftInfo.category)}</span>
                  <span className="font-black text-lg">{getCategoryName(giftInfo.category)}</span>
                </div>
                <div className="text-3xl font-black text-purple-600 mb-2">
                  €{giftInfo.value.toFixed(2)} tegoed
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  Te besteden binnen deze categorie
                </p>
              </div>

              <div className="space-y-4">
                <div className="text-left mb-6">
                  <h3 className="font-black text-gray-900 mb-3 text-lg">
                    ✨ Wat wil je doen met je cadeau?
                  </h3>
                </div>

                {/* Option 1: Direct Besteden */}
                <button
                  onClick={() => claimGift('spend')}
                  disabled={loading}
                  className="w-full p-6 border-2 border-green-200 hover:border-green-400 rounded-xl transition-all text-left hover:bg-green-50 transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <QrCodeIcon className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-gray-900 text-lg">Direct Besteden</h4>
                      <p className="text-sm text-gray-600 font-medium">
                        Krijg meteen een QR-code om €{giftInfo.value.toFixed(2)} korting te krijgen bij partners
                      </p>
                    </div>
                    <ArrowRightIcon className="w-6 h-6 text-gray-400" />
                  </div>
                </button>

                {/* Option 2: Opslaan in Spaarpot */}
                <button
                  onClick={() => claimGift('save')}
                  disabled={loading}
                  className="w-full p-6 border-2 border-purple-200 hover:border-purple-400 rounded-xl transition-all text-left hover:bg-purple-50 transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <WalletIcon className="w-8 h-8 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-gray-900 text-lg">Toevoegen aan Spaarpot</h4>
                      <p className="text-sm text-gray-600 font-medium">
                        Bewaar €{giftInfo.value.toFixed(2)} in je {getCategoryName(giftInfo.category)}-spaarpot voor later
                      </p>
                    </div>
                    <ArrowRightIcon className="w-6 h-6 text-gray-400" />
                  </div>
                </button>

                {loading && (
                  <div className="flex items-center justify-center gap-3 text-purple-600 py-4">
                    <div className="animate-spin w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full" />
                    <span className="font-bold">Bezig met claimen...</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Result */}
          {step === 'result' && result && (
            <div className="text-center">
              <div className="text-8xl mb-8">✅</div>
              <h1 className="text-3xl font-black text-gray-900 mb-6">
                Cadeau Succesvol Geclaimd!
              </h1>

              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="text-3xl">{result.gift.emoji}</span>
                  <span className="font-black text-lg">
                    {result.gift.quantity}x {result.gift.name}
                  </span>
                </div>
                <p className="text-sm text-green-700 font-bold">
                  Van {result.sender} • €{result.gift.value.toFixed(2)}
                </p>
              </div>

              {result.choice === 'spend' && result.spendQR ? (
                <>
                  <h3 className="text-xl font-black text-gray-900 mb-6">
                    🎯 Direct Besteden - QR Code
                  </h3>
                  <div className="bg-white p-6 rounded-xl border-2 border-gray-200 mb-6 shadow-lg">
                    <img 
                      src={result.spendQR} 
                      alt="QR Code voor uitgeven" 
                      className="w-48 h-48 mx-auto"
                    />
                  </div>
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-8">
                    <p className="text-sm text-blue-800 font-bold">
                      💳 Waarde: €{result.spendValue?.toFixed(2)} | Laat scannen bij een {getCategoryName(result.gift.category)} partner
                    </p>
                  </div>
                </>
                 ) : result.addedToSpaarpot && (
                <>
                  <h3 className="text-xl font-black text-gray-900 mb-6">
                    💰 Toegevoegd aan Spaarpot
                  </h3>
                  <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6 mb-8">
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <span className="text-2xl">{getCategoryEmoji(result.gift.category)}</span>
                      <span className="font-black text-lg">{getCategoryName(result.gift.category)} Spaarpot</span>
                    </div>
                    <div className="text-3xl font-black text-purple-600 mb-2">
                      +€{result.gift.value.toFixed(2)}
                    </div>
                    <p className="text-sm text-purple-700 font-bold">
                      Je kunt dit later uitgeven in je spaarpot dashboard
                    </p>
                  </div>
                  <Link 
                    href="/credits" 
                    className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg transform hover:scale-105"
                  >
                    <WalletIcon className="w-6 h-6" />
                    Naar Mijn Spaarpotten
                  </Link>
                </>
              )}

              <div className="mt-12 pt-8 border-t-2 border-gray-200">
                <p className="text-sm text-gray-600 mb-4 font-medium">
                  Bedankt voor het gebruik van Pebbling! 🎉
                </p>
                <div className="flex gap-4 justify-center">
                  <Link 
                    href="/" 
                    className="text-purple-600 hover:text-purple-700 font-bold"
                  >
                    Terug naar home
                  </Link>
                  <Link 
                    href="/shop" 
                    className="text-blue-600 hover:text-blue-700 font-bold"
                  >
                    Naar shop
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}