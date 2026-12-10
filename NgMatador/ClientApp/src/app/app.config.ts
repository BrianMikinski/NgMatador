import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { APP_ID, ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection(),
        { provide: APP_ID, useValue: 'ng-cli-universal' },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideRouter(appRoutes)
    ]
};
