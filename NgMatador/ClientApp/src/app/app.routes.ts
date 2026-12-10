import { Routes } from '@angular/router';
import { AllComponent } from './all/all.component';
import { BooksComponent } from './books/books.component';
import { CounterComponent } from './counter/counter.component';
import { FetchDataComponent } from './fetch-data/fetch-data.component';
import { HomeComponent } from './home/home.component';
import { MoviesComponent } from './movies/movies.component';
import { PeriodicElementsComponent } from './periodic-elements/periodic-elements.component';

export const appRoutes: Routes = [
    { path: '', component: HomeComponent, pathMatch: 'full' },
    { path: 'counter', component: CounterComponent },
    { path: 'fetch-data', component: FetchDataComponent },
    { path: 'periodic-elements', component: PeriodicElementsComponent },
    { path: 'movies', component: MoviesComponent },
    { path: 'books', component: BooksComponent }, // user a route resolver
    { path: 'all', component: AllComponent },
];
