'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

interface ClaimData {
  success: boolean
  message: string
  gift: {
    name: string
    emoji: string
  }
  instructions: string
}

export default function ClaimPage() {
  const params = useParams()
  const transactionId = params.transactionId as string
  const [claimData, setClaimData] = useState<ClaimData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchClaim = async () => {
      try {
        const response = await fetch(`https://cadeautjes.loca.lt/api/claim/${transactionId}`)
        const data = await response.json()
        setClaimData(data)
      } catch (error) {
        console.error('Claim error:', error)
      } finally {
        setLoading(false)
      }
    }

    if (transactionId) {
      fetchClaim()
    }
  }, [transactionId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-blue-700 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  if (!claimData || !claimData.success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-700 to-red-800 flex items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-3xl font-bold mb-4">❌ Cadeau niet gevonden</h1>
          <p>Deze claim link is ongeldig of al gebruikt.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-blue-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="text-6xl mb-6">{claimData.gift.emoji}</div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          🎉 Gefeliciteerd!
        </h1>
        
        <p className="text-xl text-gray-600 mb-6">
          Je hebt een <strong>{claimData.gift.name}</strong> gekregen!
        </p>
        
        <div className="bg-gray-100 rounded-2xl p-6 mb-6">
          <p className="text-lg text-gray-700 font-medium">
            {claimData.instructions}
          </p>
        </div>
        
        <div className="space-y-3">
          <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
            📱 Download Cadeautjes App
          </button>
          
          <p className="text-sm text-gray-500">
            Download de app om zelf cadeautjes te versturen!
          </p>
        </div>
      </div>
    </div>
  )
}