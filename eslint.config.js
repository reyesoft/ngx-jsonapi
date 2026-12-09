// @ts-check
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const prettier = require('eslint-config-prettier');

module.exports = (async () => {
    // eslint-plugin-unicorn and eslint-plugin-rxjs-x are ESM only
    const unicorn = (await import('eslint-plugin-unicorn')).default;
    const rxjsX = (await import('eslint-plugin-rxjs-x')).default;

    return tseslint.config(
        {
            ignores: ['projects/**', 'dist/**', 'demo-dist/**', 'coverage/**', 'node_modules/**', 'setup-jest.ts', '**/*.js']
        },
        {
            files: ['demo/**/*.ts'],
            extends: [...tseslint.configs.recommended, ...angular.configs.tsRecommended, prettier],
            processor: angular.processInlineTemplates,
            languageOptions: {
                parserOptions: {
                    project: ['./tsconfig.json'],
                    tsconfigRootDir: __dirname
                }
            },
            plugins: {
                unicorn,
                'rxjs-x': rxjsX
            },
            rules: {
                '@angular-eslint/component-selector': ['error', { type: 'element', prefix: ['app', 'demo', 'rs'], style: 'kebab-case' }],
                '@angular-eslint/directive-selector': [
                    'error',
                    { type: 'attribute', prefix: ['app', 'rs', 'colmena'], style: 'camelCase' }
                ],
                '@angular-eslint/no-attribute-decorator': 'error',
                '@angular-eslint/no-forward-ref': 'error',
                // the demo still uses NgModules and constructor injection
                '@angular-eslint/prefer-standalone': 'off',
                '@angular-eslint/prefer-inject': 'off',
                '@typescript-eslint/array-type': ['error', { default: 'generic' }],
                'no-shadow': 'off',
                '@typescript-eslint/no-shadow': 'error',
                '@typescript-eslint/consistent-type-assertions': 'off',
                '@typescript-eslint/await-thenable': 'off',
                '@typescript-eslint/ban-ts-comment': 'error',
                '@typescript-eslint/consistent-type-definitions': 'error',
                '@typescript-eslint/explicit-member-accessibility': [
                    'error',
                    {
                        accessibility: 'explicit',
                        overrides: { accessors: 'explicit', constructors: 'explicit', parameterProperties: 'explicit' }
                    }
                ],
                '@typescript-eslint/typedef': [
                    'error',
                    { variableDeclaration: true, parameter: true, memberVariableDeclaration: true, propertyDeclaration: true }
                ],
                '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],
                '@typescript-eslint/naming-convention': 'off',
                '@typescript-eslint/member-ordering': 'off',
                '@typescript-eslint/no-empty-function': 'error',
                '@typescript-eslint/no-extraneous-class': 'off',
                '@typescript-eslint/no-floating-promises': 'off',
                '@typescript-eslint/no-for-in-array': 'error',
                '@typescript-eslint/no-inferrable-types': 'off',
                '@typescript-eslint/no-this-alias': 'error',
                '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'error',
                '@typescript-eslint/no-unnecessary-qualifier': 'error',
                '@typescript-eslint/no-unnecessary-type-arguments': 'error',
                '@typescript-eslint/no-unnecessary-type-assertion': 'off',
                '@typescript-eslint/no-unused-vars': 'off',
                '@typescript-eslint/no-require-imports': 'error',
                '@typescript-eslint/prefer-readonly': 'off',
                '@typescript-eslint/promise-function-async': 'off',
                '@typescript-eslint/require-await': 'error',
                '@typescript-eslint/restrict-plus-operands': 'off',
                '@typescript-eslint/strict-boolean-expressions': 'off',
                '@typescript-eslint/unbound-method': 'off',
                '@typescript-eslint/no-explicit-any': 'off',
                'arrow-body-style': 'off',
                'class-methods-use-this': 'off',
                curly: ['error', 'multi-line'],
                'max-lines': ['error', 1000],
                'no-duplicate-case': 'error',
                'no-duplicate-imports': 'error',
                'no-empty': 'error',
                'no-extra-bind': 'error',
                'no-new-func': 'error',
                'no-plusplus': ['error', { allowForLoopAfterthoughts: true }],
                'no-redeclare': 'error',
                'no-restricted-syntax': ['error', 'ForInStatement'],
                '@typescript-eslint/return-await': ['error', 'in-try-catch'],
                'no-sequences': 'error',
                'no-sparse-arrays': 'error',
                'no-template-curly-in-string': 'error',
                'no-void': 'error',
                'padding-line-between-statements': ['error', { blankLine: 'always', prev: '*', next: 'return' }],
                'prefer-object-spread': 'error',
                'unicorn/filename-case': ['error', { case: 'kebabCase' }],
                'rxjs-x/no-create': 'error',
                'rxjs-x/no-unsafe-catch': 'error',
                'rxjs-x/no-unsafe-first': 'error',
                'rxjs-x/no-unsafe-switchmap': 'error',
                'rxjs-x/no-unsafe-takeuntil': 'error',
                'rxjs-x/throw-error': 'error',
                yoda: 'error'
            }
        },
        {
            files: ['demo/**/*.html'],
            ignores: ['demo/index.html'],
            extends: [...angular.configs.templateRecommended]
        }
    );
})();
