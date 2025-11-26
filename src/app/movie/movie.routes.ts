import { Routes } from '@angular/router';
import { MovieList } from './movie-list/movie-list';
import { MovieDetail } from './movie-detail/movie-detail';

export const MOVIE_ROUTES: Routes = [
    { path: '', component: MovieList },
    { path: ':id', component: MovieDetail }
];