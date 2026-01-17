export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: number;
  reviews: number;
}

export interface Category {
  id: string;
  title: string;
  image: string;
  name: string;
  description: string;
  icon: string;
  fullDescription: string;
  products: Product[];
}

export const CATEGORIES_DATA: { [key: string]: Category } = {
  'fruits-and-veges': {
    id: 'fruits-and-veges',
    title: 'Fruits & Vegetables',
    image: '/assets/images/category-thumb-1.jpg',
    name: 'Fruits & Vegetables',
    description: 'Fresh and organic produce',
    icon: '🥕',
    fullDescription: 'Discover our wide selection of fresh, organic fruits and vegetables. Sourced directly from local farms, our produce is picked at peak ripeness to ensure the best quality and flavor. We offer seasonal varieties and year-round favorites.',
    products: [
      { id: '1', name: 'Organic Apples', price: 3.99, image: '/assets/images/product-1.jpg', description: 'Fresh organic apples', category: 'fruits-and-veges', rating: 4.5, reviews: 128 },
      { id: '2', name: 'Carrots Bundle', price: 2.99, image: '/assets/images/product-2.jpg', description: 'Fresh carrots bundle', category: 'fruits-and-veges', rating: 4.8, reviews: 95 },
      { id: '3', name: 'Spinach', price: 4.49, image: '/assets/images/product-3.jpg', description: 'Fresh spinach leaves', category: 'fruits-and-veges', rating: 4.6, reviews: 72 },
      { id: '4', name: 'Tomatoes', price: 5.99, image: '/assets/images/product-4.jpg', description: 'Ripe tomatoes', category: 'fruits-and-veges', rating: 4.7, reviews: 156 },
      { id: '5', name: 'Broccoli', price: 3.49, image: '/assets/images/product-5.jpg', description: 'Fresh broccoli florets', category: 'fruits-and-veges', rating: 4.4, reviews: 64 },
      { id: '6', name: 'Bell Peppers', price: 4.99, image: '/assets/images/product-6.jpg', description: 'Colorful bell peppers', category: 'fruits-and-veges', rating: 4.9, reviews: 203 }
    ]
  },
  'breads-and-sweets': {
    id: 'breads-and-sweets',
    title: 'Breads & Sweets',
    image: '/assets/images/category-thumb-2.jpg',
    name: 'Breads & Sweets',
    description: 'Freshly baked goods',
    icon: '🥖',
    fullDescription: 'Indulge in our delicious selection of freshly baked breads and sweet treats. All items are made daily with the finest ingredients and no artificial preservatives.',
    products: [
      { id: '7', name: 'Sourdough Bread', price: 5.99, image: '/assets/images/product-7.jpg', description: 'Classic sourdough loaf', category: 'breads-and-sweets', rating: 4.9, reviews: 340 },
      { id: '8', name: 'Chocolate Croissants', price: 6.99, image: '/assets/images/product-8.jpg', description: 'Buttery chocolate croissants', category: 'breads-and-sweets', rating: 5.0, reviews: 287 },
      { id: '9', name: 'Whole Wheat Bread', price: 4.49, image: '/assets/images/product-9.jpg', description: 'Nutritious whole wheat bread', category: 'breads-and-sweets', rating: 4.6, reviews: 156 },
      { id: '10', name: 'Blueberry Muffins', price: 5.49, image: '/assets/images/product-10.jpg', description: 'Fresh blueberry muffins', category: 'breads-and-sweets', rating: 4.8, reviews: 198 }
    ]
  },
  'beverages': {
    id: 'beverages',
    title: 'Beverages',
    image: '/assets/images/category-thumb-3.jpg',
    name: 'Beverages',
    description: 'Drinks & refreshments',
    icon: '🥤',
    fullDescription: 'Quench your thirst with our selection of refreshing beverages. From fresh juices to specialty drinks, we have something for every taste.',
    products: [
      { id: '11', name: 'Fresh Orange Juice', price: 3.99, image: '/assets/images/product-11.jpg', description: 'Freshly squeezed orange juice', category: 'beverages', rating: 4.7, reviews: 224 },
      { id: '12', name: 'Almond Milk', price: 4.99, image: '/assets/images/product-12.jpg', description: 'Organic almond milk', category: 'beverages', rating: 4.5, reviews: 142 },
      { id: '13', name: 'Green Tea', price: 7.99, image: '/assets/images/product-13.jpg', description: 'Premium green tea blend', category: 'beverages', rating: 4.9, reviews: 189 },
      { id: '14', name: 'Iced Coffee', price: 5.49, image: '/assets/images/product-14.jpg', description: 'Cold brew iced coffee', category: 'beverages', rating: 4.8, reviews: 267 }
    ]
  },
  'dairy-products': {
    id: 'dairy-products',
    title: 'Dairy Products',
    image: '/assets/images/category-thumb-4.jpg',
    name: 'Dairy Products',
    description: 'Milk, cheese & yogurt',
    icon: '🥛',
    fullDescription: 'Choose from our premium selection of dairy products. All items are sourced from local dairy farms and meet the highest quality standards.',
    products: [
      { id: '15', name: 'Greek Yogurt', price: 4.99, image: '/assets/images/product-15.jpg', description: 'Creamy Greek yogurt', category: 'dairy-products', rating: 4.8, reviews: 312 },
      { id: '16', name: 'Cheddar Cheese', price: 7.99, image: '/assets/images/product-16.jpg', description: 'Sharp cheddar cheese', category: 'dairy-products', rating: 4.9, reviews: 178 },
      { id: '17', name: 'Whole Milk', price: 3.49, image: '/assets/images/product-17.jpg', description: 'Fresh whole milk', category: 'dairy-products', rating: 4.6, reviews: 145 },
      { id: '18', name: 'Mozzarella', price: 6.49, image: '/assets/images/product-18.jpg', description: 'Fresh mozzarella balls', category: 'dairy-products', rating: 4.9, reviews: 201 }
    ]
  },
  'meat-fish': {
    id: 'meat-fish',
    title: 'Meat & Fish',
    image: '/assets/images/category-thumb-5.jpg',
    name: 'Meat & Fish',
    description: 'Premium quality proteins',
    icon: '🥩',
    fullDescription: 'Premium cuts of meat and fresh fish selection. All products are carefully selected and stored under optimal conditions.',
    products: [
      { id: '19', name: 'Salmon Fillet', price: 14.99, image: '/assets/images/product-19.jpg', description: 'Fresh Atlantic salmon fillet', category: 'meat-fish', rating: 4.9, reviews: 298 },
      { id: '20', name: 'Chicken Breast', price: 9.99, image: '/assets/images/product-20.jpg', description: 'Boneless chicken breast', category: 'meat-fish', rating: 4.7, reviews: 267 },
      { id: '21', name: 'Ground Beef', price: 10.99, image: '/assets/images/product-21.jpg', description: 'Lean ground beef', category: 'meat-fish', rating: 4.8, reviews: 189 },
      { id: '22', name: 'Shrimp', price: 12.99, image: '/assets/images/product-22.jpg', description: 'Fresh wild-caught shrimp', category: 'meat-fish', rating: 4.9, reviews: 245 }
    ]
  },
  'snacks': {
    id: 'snacks',
    title: 'Snacks',
    image: '/assets/images/category-thumb-6.jpg',
    name: 'Snacks',
    description: 'Tasty treats',
    icon: '🍪',
    fullDescription: 'Satisfy your cravings with our delicious snack selection. From healthy options to indulgent treats, find your perfect snack.',
    products: [
      { id: '23', name: 'Almond Granola', price: 6.99, image: '/assets/images/product-23.jpg', description: 'Crunchy almond granola', category: 'snacks', rating: 4.8, reviews: 234 },
      { id: '24', name: 'Chocolate Chip Cookies', price: 5.99, image: '/assets/images/product-24.jpg', description: 'Classic chocolate chip cookies', category: 'snacks', rating: 4.9, reviews: 412 },
      { id: '25', name: 'Tortilla Chips', price: 3.99, image: '/assets/images/product-25.jpg', description: 'Crispy tortilla chips', category: 'snacks', rating: 4.6, reviews: 178 },
      { id: '26', name: 'Mixed Nuts', price: 7.99, image: '/assets/images/product-26.jpg', description: 'Roasted mixed nuts', category: 'snacks', rating: 4.9, reviews: 356 }
    ]
  }
};
