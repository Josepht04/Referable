import { NextResponse } from 'next/server'
import { createAccount } from '../../lib/automation'
import { getTempEmails } from '../../lib/tempMail'
import { AutomationRequest, AutomationResult } from '../../types'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const { referralLink, accountCount }: AutomationRequest = await request.json()

  try {
    if (!referralLink || !accountCount) {
      return NextResponse.json(
        { success: false, message: 'Missing required parameters' },
        { status: 400 }
      )
    }

    const emails = await getTempEmails(accountCount)
    const results: AutomationResult = {
      success: true,
      accounts: []
    }

    for (const email of emails) {
      const result = await createAccount(referralLink, email, (status) => {
        console.log('Status update:', status)
      })
      results.accounts.push(result)
    }

    return NextResponse.json(results)
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        message: error instanceof Error ? error.message : 'Unknown error',
        accounts: [] 
      },
      { status: 500 }
    )
  }
}