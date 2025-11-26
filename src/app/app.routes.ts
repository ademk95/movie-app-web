import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'movie', pathMatch: 'full' },
    {
        path: 'movie',
        loadChildren: () =>
            import('./movie/movie.routes').then(m => m.MOVIE_ROUTES)
    }
];
