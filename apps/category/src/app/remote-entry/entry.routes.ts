import { Route } from '@angular/router';
import { RemoteEntryComponent } from './entry.component';
import { ListCategoryComponent } from '../components/list-category/list-category.component';
import { CategoryDetailComponent } from '../components/category-detail/category-detail.component';

export const remoteRoutes: Route[] = [
    { path: '', component: ListCategoryComponent },
    { path: 'list', component: ListCategoryComponent },
    { path: ':id', component: CategoryDetailComponent },
];
