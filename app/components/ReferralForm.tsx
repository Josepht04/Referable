'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function ReferralForm() {
  const [referralLink, setReferralLink] = useState('')
  const [accountCount, setAccountCount] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/automation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          referralLink,
          accountCount
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast.success(`Created ${data.accounts.length} accounts!`)
        router.refresh()
      } else {
        toast.error(data.message || 'Failed to create accounts')
      }
    } catch (error) {
      toast.error('An error occurred while processing your request')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm-black font-medium mb-1 text-gray-900">
          Referral Link
        </label>
        <input
          type="url"
          value={referralLink}
          onChange={(e) => setReferralLink(e.target.value)}
          className="w-full p-2 border rounded text-black"
          placeholder="https://example.com/ref=yourlink"
          required
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-black">
          Number of Accounts (1-100)
        </label>
        <input
          type="number"
          min="1"
          max="100"
          value={accountCount}
          onChange={(e) => setAccountCount(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
          className="w-full p-2 border rounded text-black"
          required
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-2 px-4 bg-blue-600 text-white rounded ${isLoading ? 'opacity-50' : ''}`}
      >
        {isLoading ? 'Processing...' : 'Start Automation'}
      </button>
    </form>
  )
}