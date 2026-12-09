// .prettierrc.js
const base = require('./node_modules/reyesoft-ci/js/rules/.prettierrc.js');

module.exports = {
    ...base,
    printWidth: 140,
    tabWidth: 4,
    overrides: [
        ...base.overrides,
        {
            files: '*.html',
            options: {
                parser: 'angular'
            }
        }
    ]
};
