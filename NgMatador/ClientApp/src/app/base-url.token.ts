import { InjectionToken } from '@angular/core';

/** The application's base URL, read from the `<base href>` element in index.html. */
export const BASE_URL = new InjectionToken<string>('BASE_URL', {
    providedIn: 'root',
    factory: () => document.getElementsByTagName('base')[0].href
});
