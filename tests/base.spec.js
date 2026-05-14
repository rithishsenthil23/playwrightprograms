import{test} from '@playwright/test'
test('my project 1' ,async({page}) =>
{
 
    await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php')
    await page.pause()
    //id (#value)
    await page.locator('#name').fill('hello')
    await page.pause()
   // await page.locator('#gender').click()
     await page.pause()
     //class (.)
     await page.locator("[type='radio']").nth(1).click()
        await page.pause()









})