const baseConfig = require('./jest.base.config');

module.exports = {
    ...baseConfig,
    roots: ['<rootDir>/projects/ngx-jsonapi-lib/src'],
    coveragePathIgnorePatterns: ['/node_modules/', '/demo/'],
    testEnvironmentOptions: {
        url: 'http://localhost/'
    },
    transform: {
        '^.+\\.(ts|js|mjs|html|svg)$': [
            'jest-preset-angular',
            {
                tsconfig: '<rootDir>/projects/ngx-jsonapi-lib/tsconfig.spec.json',
                stringifyContentPathRegex: '\\.(html|svg)$'
            }
        ]
    }
};
