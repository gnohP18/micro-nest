import { Injectable } from '@angular/core';
import { CATEGORIES_DATA, Category, Product } from '../data/categories.data';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  
  getAllCategories(): Category[] {
    return Object.values(CATEGORIES_DATA);
  }

  getCategoryById(id: string): Category | null {
    return CATEGORIES_DATA[id] || null;
  }

  searchCategories(query: string): Category[] {
    const lowerQuery = query.toLowerCase();
    return this.getAllCategories().filter(cat =>
      cat.title.toLowerCase().includes(lowerQuery) ||
      cat.description?.toLowerCase().includes(lowerQuery)
    );
  }

  getProductsByCategory(categoryId: string): Product[] {
    const category = this.getCategoryById(categoryId);
    return category?.products || [];
  }

  getProductById(productId: string): Product | null {
    const allProducts = this.getAllCategories()
      .flatMap(cat => cat.products);
    return allProducts.find(p => p.id === productId) || null;
  }
}
