import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, shareReplay } from 'rxjs';
// تأكد من عمل import للـ Interface بتاعك
import { allPostsData, Post } from '../interfaces/data.interface';

@Injectable({
  providedIn: 'root'
})
export class StaticDataService {
  private http = inject(HttpClient);
  private url = 'posts/posts.json';

  private data$!: Observable<allPostsData>;

  getPosts(): Observable<allPostsData> {
    if (!this.data$) {

      this.data$ = this.http.get<allPostsData>(this.url).pipe(
        shareReplay(1)
      );
    }
    return this.data$;
  }
  getPostById(id: number): Observable<Post | undefined> {
    return this.getPosts().pipe(
      map(data => data.posts.find(p => p.id === id))
    );
  }
}
