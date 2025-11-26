import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TmdbService {
    private baseUrl = environment.api;
    private token = environment.tmdbToken;

    public movies = signal<any[]>([]);
    public totalPages = signal(0);
    public currentPage = signal(1);
    public pageSize = 10;

    constructor(private http: HttpClient) { }

    public loadPopularMovies(page: number = 1) {
        const headers = new HttpHeaders({
            Authorization: `Bearer ${this.token}`,
            'Content-Type': 'application/json;charset=utf-8'
        });

        this.http.get<{ results: any[], total_pages: number }>(
            `${this.baseUrl}/movie/popular?page=${page}`,
            { headers }
        ).subscribe(res => {
            this.movies.set(res.results);
            this.totalPages.set(res.total_pages);
            this.currentPage.set(page);
        });
    }

    public getMovieDetail(id: number) {
        return this.http.get(`${this.baseUrl}/movie/${id}`, {
            headers: { Authorization: `Bearer ${this.token}` }
        });
    }
}
