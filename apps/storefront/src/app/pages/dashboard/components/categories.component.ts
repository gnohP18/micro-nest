import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CategoryService, Category } from '../../../services/category.service';

@Component({
    selector: 'mfe-storefront-category-section',
    imports: [ CommonModule ],
    standalone: true,
    templateUrl: './categories.component.html'
})

export class CategoriesComponent implements OnInit {
    constructor(
    private router: Router
  ) {}

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  categories = [
    { title: 'Fruits & Veges', image: '/assets/images/category-thumb-1.jpg', id: 'fruits-and-veges' },
    { title: 'Breads & Sweets', image: '/assets/images/category-thumb-2.jpg', id: 'breads-and-sweets' },
    { title: 'Beverages', image: '/assets/images/category-thumb-3.jpg', id: 'beverages' },
  ];

    onCategoryClick(category: Category): void {
    if (category.id) {
      // Navigate to category details page with the category ID
      this.router.navigate(['/category'], { queryParams: { id: category.id } });
    } else {
      // If no ID, navigate by title
      this.router.navigate(['/category'], { queryParams: { name: category.title } });
    }
  }
}
