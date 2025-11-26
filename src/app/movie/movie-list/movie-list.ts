import { Component, inject } from '@angular/core';
import { TmdbService } from '../../services/tmdb.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-list',
  imports: [CommonModule],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.scss',
  standalone: true
})
export class MovieList {
  private router = inject(Router);
  public tmdb = inject(TmdbService);

  constructor() { }

  ngOnInit() {
    this.tmdb.loadPopularMovies();
  }

  prevPage() {
    if (this.tmdb.currentPage() > 1) {
      this.tmdb.loadPopularMovies(this.tmdb.currentPage() - 1);
    }
  }

  nextPage() {
    if (this.tmdb.currentPage() < this.tmdb.totalPages()) {
      this.tmdb.loadPopularMovies(this.tmdb.currentPage() + 1);
    }
  }

  goDetail(id: number) {
    this.router.navigate(['/movie', id]);
  }
}
