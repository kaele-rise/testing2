import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';

export default [
    {
        // Игнорируем папки, которые не нужно проверять
        ignores: [
            "node_modules/**",
            "playwright-report/**",
            "blob-report/**",
            "test-results/**"
        ]
    },
{
    // Применяем правила к TS-файлам
    files: ['**/*.ts'],
    languageOptions: {
        parser: tsParser,
    },
    plugins: {
        '@typescript-eslint': tsPlugin,
    },
    rules: {
        // Берем базовые рекомендованные правила и отключаем самые строгие,
        // чтобы CI не падал из-за мелочей
        ...tsPlugin.configs.recommended.rules,
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/no-unused-vars': 'warn',
    },
},
];
