'use client';

import { create } from 'zustand';
import axios from 'axios';

export const useUserStore = create((set, get) => ({
  users: [],
  selectedUser: null,
  total: 0,
  loading: false,
  error: null,
  cache: {},

  fetchUsers: async ({ limit = 10, skip = 0, search = '' }) => {
    const key = `users-${limit}-${skip}-${search}`;
    const cached = get().cache[key];

    // Caching avoids repeated API calls for the same page/search result.
    if (cached) {
      set({ users: cached.users, total: cached.total });
      return;
    }

    set({ loading: true, error: null });
    try {
      const url = search
        ? `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

      const res = await axios.get(url);
      set((state) => ({
        users: res.data.users,
        total: res.data.total,
        loading: false,
        cache: {
          ...state.cache,
          [key]: { users: res.data.users, total: res.data.total },
        },
      }));
    } catch (error) {
      set({ error: 'Failed to fetch users', loading: false });
    }
  },

  fetchUserById: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get(`https://dummyjson.com/users/${id}`);
      set({ selectedUser: res.data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch user details', loading: false });
    }
  },
}));
