'use client';

import { create } from 'zustand';
import axios from 'axios';

export const useProductStore = create((set, get) => ({
  products: [],
  selectedProduct: null,
  categories: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},

  fetchProducts: async ({ limit = 10, skip = 0, search = '', category = '' }) => {
    const key = `products-${limit}-${skip}-${search}-${category}`;
    const cached = get().cache[key];

    // Caching helps the UI feel faster when the user comes back to a previous page/filter.
    if (cached) {
      set({ products: cached.products, total: cached.total });
      return;
    }

    set({ loading: true, error: null });
    try {
      let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
      }

      if (category) {
        url = `https://dummyjson.com/products/category/${category}`;
      }

      const res = await axios.get(url);
      set((state) => ({
        products: res.data.products,
        total: res.data.total,
        loading: false,
        cache: {
          ...state.cache,
          [key]: { products: res.data.products, total: res.data.total },
        },
      }));
    } catch (error) {
      set({ error: 'Failed to fetch products', loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const res = await axios.get('https://dummyjson.com/products/categories');
      const data = res.data.map((item) => (typeof item === 'string' ? item : item.slug));
      set({ categories: data });
    } catch (error) {
      set({ categories: [] });
    }
  },

  fetchProductById: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      set({ selectedProduct: res.data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch product details', loading: false });
    }
  },
}));
