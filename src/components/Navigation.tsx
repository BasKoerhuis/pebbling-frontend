'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ShoppingCartIcon } from '@heroicons/react/24/outline'

interface NavigationProps {
  isAuthenticated?: boolean
  user?: { email: string } | null
  onLogin?: () => void
  cartItems?: number
  onCartToggle?: () => void
  showCart?: boolean
}

export default function Navigation({ 
  isAuthenticated = false, 
  user = null, 
  onLogin,
  cartItems = 0,
  onCartToggle,
  showCart = false
}: NavigationProps) {
  const pathname = usePathname()

  const isActivePage = (path: string) => pathname === path

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity duration-200">
            <Image 
              src="/pebbling.png" 
              alt="Pebbling" 
              width={100} 
              height={100}
              className="h-10 w-auto"
            />
          </Link>
          
          {/* Main Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/shop" 
              className={`font-medium transition-colors duration-200 ${
                isActivePage('/shop') 
                  ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Shop
            </Link>
            
            {isAuthenticated && (
              <>
                <Link 
                  href="/dashboard" 
                  className={`font-medium transition-colors duration-200 ${
                    isActivePage('/dashboard') 
                      ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  Dashboard
                </Link>
                
                <Link 
                  href="/credits" 
                  className={`font-medium transition-colors duration-200 ${
                    isActivePage('/credits') 
                      ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  Spaarpotten
                </Link>
              </>
            )}
            
            <Link 
              href="/partners" 
              className={`font-medium transition-colors duration-200 ${
                isActivePage('/partners') 
                  ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Partners
            </Link>
          </div>
          
          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            
            {/* User Status */}
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg border">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 font-medium text-sm">
                  {user.email}
                </span>
              </div>
            ) : (
              <button
                onClick={onLogin}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Inloggen
              </button>
            )}
            
            {/* Cart Button (alleen tonen als onCartToggle functie is meegegeven) */}
            {onCartToggle && (
              <button
                onClick={onCartToggle}
                className="relative bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <ShoppingCartIcon className="w-5 h-5" />
                <span>Winkelwagen</span>
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold">
                    {cartItems}
                  </span>
                )}
              </button>
            )}
          </div>
          
        </div>
      </div>
      
      {/* Mobile Menu - voor latere uitbreiding */}
      <div className="md:hidden border-t border-gray-200 bg-gray-50 px-6 py-3">
        <div className="flex flex-col space-y-2">
          <Link href="/shop" className="text-gray-700 hover:text-blue-600 font-medium py-2">
            Shop
          </Link>
          {isAuthenticated && (
            <>
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                Dashboard
              </Link>
              <Link href="/credits" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                Spaarpotten
              </Link>
            </>
          )}
          <Link href="/partners" className="text-gray-700 hover:text-blue-600 font-medium py-2">
            Partners
          </Link>
        </div>
      </div>
    </nav>
  )
}