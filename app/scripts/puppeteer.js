const puppeteer = require('puppeteer')

async function runAutomation(referralLink, email, password) {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox']
  })

  try {
    const page = await browser.newPage()
    await page.goto(referralLink, { waitUntil: 'networkidle2' })
    
    // Fill form - adjust selectors for target site
    await page.type('#email', email)
    await page.type('#password', password)
    await page.click('#submit-btn')
    
    // Wait for success/error
    await page.waitForSelector('.success-message, .error-message', { timeout: 10000 })
    
    const success = await page.evaluate(() => {
      return document.querySelector('.success-message') !== null
    })
    
    return success
  } finally {
    await browser.close()
  }
}

module.exports = { runAutomation }