import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { stat } from 'fs';
import { StaticDataService } from '../../services/data.service';
import { Post } from '../../interfaces/data.interface';
import { CardComponent } from "../card/card.component";

@Component({
  selector: 'app-blog-details',
  imports: [CardComponent, RouterLink],
  templateUrl: './blog-details.component.html',
  styleUrl: './blog-details.component.css',
})
export class BlogDetailsComponent {
  private route = inject(ActivatedRoute);
  private dataService = inject(StaticDataService);

  post: Post | undefined;
  articleSections: string[] = [];
  relatedPosts: Post[] = [];

  ngOnInit() {
    this.getpostById();
  }
  getpostById() {
    let id = Number(this.route.snapshot.paramMap.get('id'));
    this.dataService.getPostById(id).subscribe(data => {
      this.post = data;
      if (this.post) {
        this.processContent(this.post.content);
        this.loadRelatedPosts(this.post.category, this.post.id);
      }
    });
  }
  processContent(content: string) {

    this.articleSections = content
      .split('\n')
      .map(line => line.replace(/[#*]/g, '').trim())
      .filter(line => line.length > 0);
  }
  loadRelatedPosts(category: string, currentId: number) {
    this.dataService.getPosts().subscribe(data => {
      this.relatedPosts = data.posts
        .filter(p => p.category === category && p.id !== currentId)
        .slice(0, 3);
    });
  }
}
