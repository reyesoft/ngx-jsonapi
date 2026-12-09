module.exports = {
    preset: 'jest-preset-angular',
    setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
    // lodash-es only ships ES modules, so let jest-preset-angular transform it.
    transformIgnorePatterns: ['node_modules/(?!.*\\.mjs$|lodash-es/)'],
    modulePathIgnorePatterns: ['<rootDir>/dist', 'node_modules/ngx-jsonapi']
};
