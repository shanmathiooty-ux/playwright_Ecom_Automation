import { test, expect } from '@playwright/test'

/* | = | Exact match | [type="text"] |
| ^= | Starts with | [id^="user"] |
| $= | Ends with | [id$="name"] |
| *= | Contains | [id*="user"] |
| ~= | Contains a whole whitespace-separated word | [class~="active"] |
| |= | Exact value or starts with value followed by hyphen | [lang|="en"] |
*/

test.describe('Home page assertions', () =>
{
test("Navigating to new practise page @Launch" , async ({page}) => {
await page.goto("https://rahulshettyacademy.com/practice");
//console.log(await page.locator(".animate-marquee").allTextContents());
await page.getByRole('heading',{name: "Client Dashboard"}).locator('xpath=../..').getByRole('button',{name: 'Start Practicing'}).click();
const dialog = page.getByRole('dialog');
await expect(page.getByRole('dialog')).toBeVisible();
await dialog.getByPlaceholder('Enter your full name').fill("shanmathi");
await dialog.locator('#verify-email').fill("shanathi.ooty@gmail.com");
await page.getByRole('button', {name: 'Verify & Continue'}).click();
await page.pause();
})
})
