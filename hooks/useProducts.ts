import { api } from '@/services/api';
import { useQuery } from '@tanstack/react-query';

export const useProducts = () => {
    return useQuery({
        queryKey: ['products'],
        queryFn: api.fetchProducts,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
};

export const useProduct = (id: number) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => api.fetchProduct(id),
        staleTime: 1000 * 60 * 5, // 5 minutes
        enabled: !!id,
    });
};
