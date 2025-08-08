import puppeteer from 'puppeteer'
import { TempEmail } from '../types'
import { solveCaptcha } from './captcha'
import { getRandomProxy } from './proxies'

export async function createAccount(
  referralLink: string,
  email: TempEmail,
  onStatusUpdate: (status: any) => void
) {
  const browser = await puppeteer.launch({
    headless: true,
    args: [
      `--proxy-server=${getRandomProxy()}`,
      '--no-sandbox',
      '--disable-setuid-sandbox'
    ]
  })

  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1366, height: 768 })
    
    // Set realistic browser fingerprints
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    )

    // Navigate to referral link
    await page.goto(referralLink, {
      waitUntil: 'networkidle2',
      timeout: 60000
    })

    // CAPTCHA handling
    if (await page.$('#captcha')) {
      await solveCaptcha(page)
    }

    // Fill registration form (adjust selectors as needed)
    await page.type('#email', email.email)
    await page.type('#password', `TempPass${Math.random().toString(36).substring(2, 10)}`)
    await page.click('#terms-checkbox')

    // Submit form
    await Promise.all([
      page.waitForNavigation(),
      page.click('#submit-button')
    ])

    // Verify success
    const success = await page.evaluate(() => {
      return document.querySelector('.success-message') !== null
    })

    return {
      email: email.email,
      status: success ? 'completed' : 'failed',
      createdAt: new Date()
    }
  } catch (error) {
    onStatusUpdate({
      email: email.email,
      status: 'failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    })
    return {
      email: email.email,
      status: 'failed',
      error: error instanceof Error ? error.message : 'Unknown error',
      createdAt: new Date()
    }
  } finally {
    await browser.close()
  }
}