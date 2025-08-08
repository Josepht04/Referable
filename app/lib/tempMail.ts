import { TempEmail } from '../types'

const DOMAINS = [
  'tempmailgen.com',
  '10minutemail.com',
  'temp-mail.io'
]

export async function getTempEmails(count: number): Promise<TempEmail[]> {
  return Array.from({ length: count }, (_, i) => ({
    id: `temp-${Math.random().toString(36).substring(2, 9)}`,
    email: `temp-${Math.random().toString(36).substring(2, 9)}@${DOMAINS[i % DOMAINS.length]}`,
    expiresAt: new Date(Date.now() + 3600000) // 1 hour from now
  }))
}

// For real implementation, integrate with:
// - Temp-Mail.org API
// - Guerrilla Mail API
// - 10MinuteMail API