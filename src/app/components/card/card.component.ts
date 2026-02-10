import { CommonModule, NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [NgClass],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() title!: string;
  @Input() description!: string;
  @Input() readTime!: string;
  @Input() authorName!: string;
  @Input() date!: string;
  @Input() authorImage!: string;
  @Input() imageUrl!: string;
  @Input() category!: string;
  @Input() layout: 'horizontal' | 'vertical' = 'vertical';
}
