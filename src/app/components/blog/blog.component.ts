import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CardComponent } from "../card/card.component";
import { StaticDataService } from '../../services/data.service';
import { Category, Post } from '../../interfaces/data.interface';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog',
  imports: [CommonModule, CardComponent, FormsModule, RouterLink],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {
  private staticDataService = inject(StaticDataService);
  private route = inject(ActivatedRoute);
  allPosts: Post[] = [];
  filteredPosts: Post[] = [];
  paginatedPosts: Post[] = [];
  categories: Category[] = [];
  selectedCategory: string = 'جميع المقالات';

  searchQuery: string = '';
  currentPage: number = 1;
  pageSize: number = 6;
  totalPages: number = 0;
  pagesArray: number[] = [];
  viewMode: 'horizontal' | 'vertical' = 'vertical';
  router: any;

  ngOnInit() {
    this.loadAllPosts();
    this.route.queryParams.subscribe(params => {
      const catFromUrl = params['category'];

      if (catFromUrl) {
        this.selectedCategory = catFromUrl;
      } else {
        this.selectedCategory = 'جميع المقالات';
      }
      this.applyFilter();
    });
  }

  loadAllPosts() {
    this.staticDataService.getPosts().subscribe({
      next: (data) => {
        this.allPosts = data.posts;
        this.categories = data.categories;
        this.applyFilter();
      }
    });
  }


  applyFilter() {
    this.filteredPosts = this.allPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory === 'جميع المقالات' || post.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });

    this.currentPage = 1;
    this.calculatePagination();
  }

  selectCategory(categoryName: string) {
    this.selectedCategory = categoryName;
    this.applyFilter();
  }
  updateCategory(cat: string) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: cat === 'جميع المقالات' ? null : cat },
      queryParamsHandling: 'merge'
    });
  }

  calculatePagination() {
    this.totalPages = Math.ceil(this.filteredPosts.length / this.pageSize);
    this.pagesArray = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    this.updateView();
  }

  updateView() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedPosts = this.filteredPosts.slice(startIndex, endIndex);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updateView();
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }
  }
  setLinkLayout(mode: 'horizontal' | 'vertical') {
    this.viewMode = mode;
  }
}
