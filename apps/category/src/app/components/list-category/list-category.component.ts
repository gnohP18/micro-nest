import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Category } from '../../shared/data/categories.data';
import { CategoryService } from '../../shared/services/category.service';

@Component({
  selector: 'app-list-category',
  imports: [CommonModule, RouterLink, HttpClientModule, FormsModule],
  standalone: true,
  templateUrl: './list-category.component.html',
  styleUrls: ['./list-category.component.scss']
})
export class ListCategoryComponent implements OnInit, OnDestroy {
  allCategories: Category[] = [];
  categories: Category[] = [];
  isLoading = false;
  error: string | null = null;
  searchQuery = '';

  private destroy$ = new Subject<void>();

  constructor(
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadCategories(): void {
    this.isLoading = true;
    this.error = null;

    setTimeout(() => {
      this.allCategories = this.categoryService.getAllCategories();
      this.categories = [...this.allCategories];
      this.isLoading = false;
    }, 300);
  }

  onSearch(query: string): void {
    this.searchQuery = query;
    if (!query.trim()) {
      this.categories = [...this.allCategories];
      return;
    }

    this.categories = this.categoryService.searchCategories(query);
  }

  onCategoryClick(category: Category): void {
    if (category.id) {
      this.router.navigate([`/category/${category.id}`]);
    }
  }
}
