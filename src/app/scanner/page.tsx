'use client'

import { useState, useEffect } from 'react'
import Script from 'next/script'

export default function ScannerPage() {
  const [result, setResult] = useState('')
  const [hasPermission, setHasPermission] = useState(false)
  const [scannerReady, setScannerReady] = useState(false)

  useEffect(() => {
    // Component is mounted, scanner can be initialized
    setScannerReady(true)
  }, [])

  const startScanner = () => {
    setResult('Opening camera...')
    // QR scanner will be initialized after script loads
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 p-4">
      <div className="max-w-2xl mx-auto text-center text-white">
        <h1 className="text-3xl font-bold mb-8">🎁 Partner Scanner</h1>
        
        <div className="bg-white/10 backdrop-blur rounded-lg p-8">
          <p className="mb-6">
            Gebruik een QR scanner app op je telefoon om gift QR codes te scannen.
          </p>
          
          <div className="space-y-4">
            <div className="bg-white/20 rounded-lg p-4">
              <h2 className="font-bold mb-2">📱 Instructies:</h2>
              <ol className="text-left space-y-2">
                <li>1. Download een QR scanner app</li>
                <li>2. Scan de QR code van het cadeau</li>
                <li>3. De code begint met "gift:" of "transaction:"</li>
                <li>4. Voer de code in bij de partner portal</li>
              </ol>
            </div>
            
            <div className="bg-white/20 rounded-lg p-4">
              <h2 className="font-bold mb-2">🏪 Demo Partner Login:</h2>
              <p>Email: demo-partner@cadeautjes.app</p>
              <p className="text-sm mt-2">Gebruik dit account om QR codes te verwerken</p>
            </div>
          </div>
          
          {result && (
            <div className="mt-6 p-4 bg-yellow-500/20 rounded-lg">
              {result}
            </div>
          )}
        </div>
        
        <div className="mt-8 text-sm opacity-75">
          <p>Camera werkt niet? Gebruik een native QR scanner app.</p>
          <p>De web-based scanner werkt het beste op Android Chrome.</p>
        </div>
      </div>
    </div>
  )
}
