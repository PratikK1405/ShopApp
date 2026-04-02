import { useState, useEffect, useMemo } from 'react';
import api from '../api/axiosInstance';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const LIMIT = 12;

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const skip = (page - 1) * LIMIT;
    api
      .get(`/products?limit=${LIMIT}&skip=${skip}`)
      .then((data: any) => {
        if (!cancelled) {
          const res = data as ProductsResponse;
          setProducts(res.products);
          setTotal(res.total);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page]);

  const pagination = useMemo(
    () => ({
      page,
      totalPages: Math.ceil(total / LIMIT),
      hasNext: page * LIMIT < total,
      hasPrev: page > 1,
    }),
    [page, total]
  );

  return { products, loading, error, pagination, setPage };
}
