import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../services/tmdb.service';

@Component({
  selector: 'app-movie-detail',
  imports: [],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss',
  standalone: true
})
export class MovieDetail {
  private route = inject(ActivatedRoute);
  private tmdb = inject(TmdbService);
  private cdr = inject(ChangeDetectorRef);

  public movie: any;
  public isLoading = true;

  constructor() {
    this.isLoading = true;
    const id = this.route.snapshot.paramMap.get('id')!;
    if (id != null) {
      this.detail(Number(id));
    }
  }

  ngOnInit() {
  }

  public detail(id: number): void {
    this.tmdb.getMovieDetail(id).subscribe({
      next: (data) => {
        this.movie = data;
      },
      error: (err) => {
        console.error('Error fetching movie details:', err);
      },
      complete: () => {
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
}
