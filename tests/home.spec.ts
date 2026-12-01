import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Главная страница: контакты и корзина (Page Object Model)', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.open('/');
    });

    test('Телефон магазина отображается и содержит ссылку для звонка', async () => {
        await expect(homePage.phoneLink).toBeVisible();
        await expect(homePage.phoneLink).toHaveText('+7 (499) 390-23-93');
        await expect(homePage.phoneLink).toHaveAttribute('href', 'tel:+74993902393');
    });

    test('Консультация эксперта доступна по ссылке в новой вкладке', async () => {
        await expect(homePage.consultBtn).toBeVisible();
        await expect(homePage.consultBtn).toHaveAttribute('href', 'https://taplink.cc/planetexotic');
        await expect(homePage.consultBtn).toHaveAttribute('target', '_blank');
    });

    test('Переход в корзину без товаров показывает сообщение о пустой корзине', async ({ page }) => {
        await expect(homePage.cartCounter).toHaveText('0');

        await homePage.cartIcon.click();

        await expect(page).toHaveURL('https://planetexotic.ru/cart/');
        await expect(page.getByText('Ваша корзина пуста!', { exact: true })).toBeVisible();
        await expect(homePage.cartCounter).toHaveText('0');
    });
});
