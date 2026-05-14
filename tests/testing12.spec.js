import {test} from '@playwright/test'
test ('cssselect', async ({page})=>

{

await page.goto('https://the-internet.herokuapp.com/login')

//css selectors

//id (#)

//using id locator in username

await page. locator('#username' ) . fill('tomsmith')

// using id locator in password

await page. locator('#password') . fill('SuperSecretPassword')

await page. pause()

//class -(.)

// await page. locator(' .radius' ) . click()

await page. pause()

//tagname

await page. locator('button' ). click()

await page.waitForTimeout(2000)

await page.goto('https://testautomationpractice.blogspot.com/')



})