import { Product } from '@/types/product';

const BASE_URL = 'https://fakestoreapi.com';

export const api = {
    async fetchProducts (): Promise<Product[]> {
        const response = await fetch(`${BASE_URL}/products`);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        return response.json();
    },

    async fetchProduct (id: number): Promise<Product> {
        const response = await fetch(`${BASE_URL}/products/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch product');
        }
        return response.json();
    },
};
