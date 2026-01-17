import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import type { Category, Product } from '../../shared/data/categories.data';
import { CategoryService } from '../../shared/services/category.service';

@Component({
  selector: 'app-category-detail',
  imports: [CommonModule, RouterLink, HttpClientModule, FormsModule],
  standalone: true,
  templateUrl: './category-detail.component.html',
  styleUrls: ['./category-detail.component.scss']
})
export class CategoryDetailComponent implements OnInit, OnDestroy {
  category: Category | null = null;
  isLoading = false;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const categoryId = params['id'];
        if (categoryId) {
          this.loadCategoryDetails(categoryId);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadCategoryDetails(id: string): void {
    this.isLoading = true;
    this.error = null;

    setTimeout(() => {
      this.category = this.categoryService.getCategoryById(id);

      if (!this.category) {
        this.error = 'Category not found';
      }

      this.isLoading = false;
    }, 300);
  }

  onProductClick(product: Product): void {
    console.log('Selected product:', product);
  }

  addToCart(product: Product): void {
    console.log('Added to cart:', product);
  }
}
