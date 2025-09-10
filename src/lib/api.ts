// ✅ DIRECT BACKEND CONNECTION - geen Next.js API routes
const API_BASE = 'https://pebbling-backend.onrender.com/api'

class ApiClient {
  private token: string | null = null

  constructor() {
    // Initialize token from localStorage on client side
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token')
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE}${endpoint}`
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    }

    console.log(`API Request: ${options.method || 'GET'} ${url}`)

    try {
      const response = await fetch(url, config)
      
      console.log(`API Response: ${response.status} ${response.statusText}`)
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error('API Error Response:', errorText)
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      console.log('API Response Data:', data)
      return data
    } catch (error: any) {
      console.error('API Request Failed:', error)
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error(`Kan niet verbinden met backend server (${API_BASE}). Is de backend actief?`)
      }
      
      throw error
    }
  }

  // Helper method to get current API base for other components
  getApiBase(): string {
    return API_BASE
  }

  isAuthenticated(): boolean {
    return !!this.token
  }

  getUser() {
    if (typeof window === 'undefined') return null
    const userData = localStorage.getItem('user')
    return userData ? JSON.parse(userData) : null
  }

  // Auth methods
  async demoLogin() {
    const data = await this.request<any>('/auth/demo-login', {
      method: 'POST',
    })
    
    if (data.token) {
      this.token = data.token
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
      }
    }
    
    return data
  }

  async register(email: string, name: string, password: string) {
    const data = await this.request<any>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, name, password }),
    })
    
    if (data.token) {
      this.token = data.token
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
      }
    }
    
    return data
  }

  async login(email: string, password: string) {
    const data = await this.request<any>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    
    if (data.token) {
      this.token = data.token
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
      }
    }
    
    return data
  }

  logout() {
    this.token = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
    }
  }

  // Gift methods
  async getGiftTypes() {
    return this.request('/gifts/types')
  }

  async purchaseGifts(items: { giftTypeId: number; quantity: number }[]) {
    return this.request('/gifts/purchase', {
      method: 'POST',
      body: JSON.stringify({ items }),
    })
  }

  // ✅ Alias voor backwards compatibility
  async purchase(items: { giftTypeId: number; quantity: number }[]) {
    return this.purchaseGifts(items)
  }

  async getInventory() {
    return this.request('/gifts/inventory')
  }

  async sendGift(giftTypeId: number, receiverEmail?: string, message?: string) {
    return this.request('/gifts/send', {
      method: 'POST',
      body: JSON.stringify({ giftTypeId, receiverEmail, message }),
    })
  }

  async getSentGifts() {
    return this.request('/gifts/sent')
  }

  async claimGift(transactionId: string) {
    return this.request(`/gifts/claim/${transactionId}`)
  }

  async syncGifts(deviceId?: string) {
    return this.request('/gifts/sync', {
      method: 'POST',
      body: JSON.stringify({ deviceId }),
    })
  }

  // ✅ NEW: Spaarpot/Credits methods
  async getCredits() {
    return this.request('/gifts/credits')
  }

  async claimGiftWithChoice(transactionId: string, email: string, choice: 'spend' | 'save') {
    return this.request('/gifts/claim-gift', {
      method: 'POST',
      body: JSON.stringify({ transactionId, email, choice }),
    })
  }

  async spendFromCredit(category: string, amount: number) {
    return this.request('/gifts/spend-from-credit', {
      method: 'POST',
      body: JSON.stringify({ category, amount }),
    })
  }

  async getCategories() {
    return this.request('/gifts/categories')
  }

  // Partner methods
  async applyPartner(data: any) {
    return this.request('/partners/apply', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async partnerDemoLogin() {
    return this.request('/partners/demo-login', {
      method: 'POST',
    })
  }

  async redeemQR(qrCode: string, partnerId?: number) {
    return this.request('/partners/redeem', {
      method: 'POST',
      body: JSON.stringify({ qrCode, partnerId }),
    })
  }

  // ✅ NEW: Check claim status (for receive page)
  async checkClaim(transactionId: string) {
    return this.request(`/claims/check/${transactionId}`)
  }

  // ✅ Demo methods
  async demoSetup() {
    return this.request('/demo/setup', {
      method: 'POST',
    })
  }
}

// Export singleton instance
const api = new ApiClient()
export default api