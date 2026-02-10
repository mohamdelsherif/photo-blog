import { Component, inject } from '@angular/core';
import { CardComponent } from "../card/card.component";
import { CommonModule } from '@angular/common';
import { StaticDataService } from '../../services/data.service';
import { allPostsData, Post } from '../../interfaces/data.interface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [CardComponent, CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly staticDataService = inject(StaticDataService);
  featuredPosts: Post[] = [];
  secandData: Post[] = [];
  ngOnInit() {
    this.get3FeaturedPosts();
    this.getSomePosts();
  }
  get3FeaturedPosts() {
    this.staticDataService.getPosts().subscribe({
      next: (data) => {
        this.featuredPosts = data.posts.slice(0, 3);

      },
      error: (err) => console.error('Error:', err)
    });
  }

  getSomePosts() {
    this.staticDataService.getPosts().subscribe({
      next: (data) => {
        this.secandData = data.posts.slice(3, 6);

      },
      error: (err) => console.error('Error:', err)
    });
  }
}
