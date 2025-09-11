'use client'

import { useState, useRef, useEffect } from 'react'

export default function ScannerPage() {
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startScanner = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setScanning(true)
        setResult('Camera actief - richt op QR code')
      }
    } catch (error) {
      setResult('Camera toegang geweigerd')
      console.error(error)
    }
  }

  const stopScanner = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setScanning(false)
  }

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 p-8">
      <div className="max-w-2xl mx-auto text-center text-white">
        <h1 className="text-4xl font-bold mb-8">🎁 Partner Scanner</h1>
        
        {scanning && (
          <video 
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full rounded-lg shadow-2xl mb-4"
          />
        )}
        
        <div className="space-x-4 mb-8">
          {!scanning ? (
            <button 
              onClick={startScanner}
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:scale-105 transition"
            >
              📷 Start Scanner
            </button>
          ) : (
            <button 
              onClick={stopScanner}
              className="bg-red-500 text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition"
            >
              Stop
            </button>
          )}
        </div>
        
        {result && (
          <div className="bg-white/20 backdrop-blur p-4 rounded-lg">
            {result}
          </div>
        )}
      </div>
    </div>
  )
}
