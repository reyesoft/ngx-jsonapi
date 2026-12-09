const baseConfig = require('./jest.base.config');

module.exports = {
    ...baseConfig,
    roots: ['<rootDir>/demo'],
    moduleNameMapper: {
        '^ngx-jsonapi$': '<rootDir>/projects/ngx-jsonapi-lib/src/public_api'
    },
    coveragePathIgnorePatterns: ['/node_modules/', '/projects/'],
    transform: {
        '^.+\\.(ts|js|mjs|html|svg)$': [
            'jest-preset-angular',
            {
                tsconfig: '<rootDir>/demo/tsconfig.spec.json',
                stringifyContentPathRegex: '\\.(html|svg)$'
            }
        ]
    }
};
