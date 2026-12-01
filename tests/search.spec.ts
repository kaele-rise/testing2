import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';

test.describe('TC-03: Поиск (Page Object Model)', () => {
    let homePage: HomePage;
    let searchPage: SearchPage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        searchPage = new SearchPage(page);
        await homePage.open('/');
    });

    test('1. Успешный поиск через форму', async () => {
        await homePage.performSearch('паук');
        await searchPage.expectResultsFound();
    });

    test('2. Ввод текста в поле поиска', async () => {
        await homePage.searchInput.fill('паук');
        await expect(homePage.searchInput).toHaveValue('паук');
    });

    test('3. Поиск несуществующего товара', async () => {
        await homePage.performSearch('zxqwv1234!@#$');
        await searchPage.expectNoResults();
    });
        // 4. Проверка выпадающих подсказок
    test('4. Проверка выпадающих подсказок (Autocomplete)', async () => {
        // Вводим часть слова, чтобы сработали подсказки
        await homePage.searchInput.click();
        await homePage.searchInput.fill('пау');
        
        // Проверяем, что блок подсказок и сам элемент подсказки появились
        await homePage.expectSuggestionsToBeVisible();
        await expect(homePage.searchSuggestionItem).toBeVisible();
    });

    // 5. Поиск заглавными буквами
    test('5. Поиск не зависит от регистра (Caps Lock)', async () => {
        // Ищем то же слово, но капсом
        await homePage.performSearch('ПАУК');
        await searchPage.expectResultsFound();
    });

    // 6. Поиск с лишними пробелами
    test('6. Поиск с лишними пробелами по краям', async () => {
        // Пользователи часто случайно ставят пробелы. Сайт должен их игнорировать.
        await homePage.performSearch('  паук  ');
        await searchPage.expectResultsFound();
    });

    // 7. Проверка, что поиск по Enter работает
    test('7. Поиск по нажатию клавиши Enter', async () => {
        // Хотя performSearch уже использует Enter, проверим это явно
        await homePage.searchInput.fill('паук');
        await homePage.searchInput.press('Enter');
        
        // Ожидаем переход на страницу результатов
        await searchPage.expectResultsFound();
    });
});
