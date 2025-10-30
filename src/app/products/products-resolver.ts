import { ResolveFn } from '@angular/router';
import { Product } from '../models/product';
import { ProductsService } from './products-service';
import { inject } from '@angular/core';
import { ProductStore } from '../products.store';

export const productsResolver: ResolveFn<Product[]> = (route, state) => {

  const productService = inject(ProductsService);
  const store = inject(ProductStore);
  const limit = Number(route.queryParamMap.get('limit'));

  return productService.getProducts(limit);
};
