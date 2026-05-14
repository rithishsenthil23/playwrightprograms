import{test}from '@playwright/test'
test('sample123',async ({page})=>{

await page.goto('https://the-internet.herokuapp.com/login')



//id

await page.locator('#username').fill('tomsmith')
await page.pause()
await page. locator('#password').fill('SuperSecretPassword')
await page. pause()
//await page.locator('.radius').click()
await page.locator('button').click()


await page.goto('https://testautomationpractice.blogspot.com/')

await page.waitForTimeout(2000)
})