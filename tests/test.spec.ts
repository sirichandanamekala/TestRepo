import{test,expect} from '../fixtures/firstFixture.ts' //Fixtures
import { LoginPage } from '../pages/loginPage'; //POM
import { ProductsPage } from '../pages/productsPage'; //POM

test ('first test', async({page}) => {
    await page.goto ('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    
    const productTitle = page.locator('.title');
    await expect(productTitle).toBeVisible();
}
)

test('second test', async({page}) => {
     await page.goto ('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    
    const verifyCart = page.locator('.shopping_cart_link');
    await expect(verifyCart).toBeVisible();

}
)
//POM
test('toatl test1', async({page}) =>{
    const loginPage = new LoginPage(page);
    const productPage = new ProductsPage(page);
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login('standard_user','secret_sauce');
    await productPage.verifyTitle();

})

test('toatl test2', async({page}) =>{
    const loginPage = new LoginPage(page);
    const productPage = new ProductsPage(page);
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login('standard_user','secret_sauce');
    await productPage.verifyCart();

})
//Fixtures
test ('total test12', async({loginPage, productsPage}) => {
await productsPage.verifyTitle();
})

test ('total test13', async({loginPage, productsPage}) => {
await productsPage.verifyCart();
})

//this is a test trt


//this is my change