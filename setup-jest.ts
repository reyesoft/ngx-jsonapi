declare var global: any;

import { setupZoneTestEnv } from 'jest-preset-angular/setup-env/zone';
import 'fake-indexeddb/auto';

setupZoneTestEnv();

// jsdom does not expose structuredClone, which fake-indexeddb needs to store values.
if (typeof global.structuredClone !== 'function') {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const v8 = require('v8');
    global.structuredClone = (value: unknown): unknown => v8.deserialize(v8.serialize(value));
}

global['CSS'] = null;

/**
 * ISSUE: https://github.com/angular/material2/issues/7101
 * Workaround for JSDOM missing transform property
 */
Object.defineProperty(document.body.style, 'transform', {
    value: (): Object => {
        return {
            enumerable: true,
            configurable: true
        };
    }
});
