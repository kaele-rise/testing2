import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

const animalsPath = '/zhivotnye/';
const beardedDragonsPath = '/zhivotnye/jashhericy/agamy/';

test.describe('Навигация по каталогу животных', () => {
    test('С главной страницы можно открыть каталог животных', async ({ page }) => {
        await new BasePage(page).open();
        await page.getByRole('link', { name: 'Посмотреть всех питомцев', exact: true }).click();

        await expect(page).toHaveURL(animalsPath);
        await expect(page.getByRole('heading', { level: 1, name: 'Животные', exact: true })).toBeVisible();
    });

    test('Из каталога можно перейти в категорию «Бородатые агамы»', async ({ page }) => {
        await new BasePage(page).open(animalsPath);
        await page.locator('a.sub-cat').filter({ hasText: 'Бородатые агамы' }).click();

        await expect(page).toHaveURL(beardedDragonsPath);
        await expect(page.getByRole('heading', { level: 1, name: 'Бородатые агамы', exact: true })).toBeVisible();
    });

    test('Ссылка «Подробнее» открывает карточку товара в новой вкладке', async ({ page }) => {
        await new BasePage(page).open(beardedDragonsPath);
        const detailsLink = page.locator('.item-c').getByRole('link', { name: 'Подробнее', exact: true }).first();
        await expect(detailsLink).toHaveAttribute('href', /\S/);
        const productUrl = await detailsLink.evaluate((link: HTMLAnchorElement) => link.href);

        const [productPage] = await Promise.all([
            page.waitForEvent('popup'),
            detailsLink.click(),
        ]);

        await expect(productPage).toHaveURL(productUrl);
        await expect(productPage.getByRole('heading', { level: 1, name: /бородатая агама/i })).toBeVisible();
    });
});
