export interface TempEmail {
  id: string
  email: string
  expiresAt: Date
}

export interface ReferralAccount {
  id: string
  email: string
  status: 'pending' | 'completed' | 'failed'
  createdAt: Date
  error?: string
}

export interface AutomationRequest {
  referralLink: string
  accountCount: number
  proxyList?: string[]
}

export interface AutomationResult {
  success: boolean
  message?: string
  accounts: ReferralAccount[]
}