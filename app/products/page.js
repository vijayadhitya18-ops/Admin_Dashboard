'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Container, Typography, TextField, Grid, MenuItem, Box, Pagination, CircularProgress } from '@mui/material';
import Navbar from '../../components/Navbar';
import ProtectedRoute from '../../components/ProtectedRoute';
import ProductCard from '../../components/ProductCard';
import { useProductStore } from '../../store/productStore';

export default function ProductsPage() {
  const { products, total, categories, loading, fetchProducts, fetchCategories } = useProductStore();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const limit = 10;

  const skip = useMemo(() => (page - 1) * limit, [page]);
  const pageCount = useMemo(() => Math.ceil(total / limit), [total]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts({ limit, skip, search, category });
  }, [fetchProducts, limit, skip, search, category]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
    setCategory('');
    setPage(1);
  }, []);

  const handleCategory = useCallback((e) => {
    setCategory(e.target.value);
    setSearch('');
    setPage(1);
  }, []);

  return (
    <ProtectedRoute>
      <Navbar />
      <Container sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>Products</Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item="true" xs={12} md={8}>
            <TextField fullWidth label="Search products" value={search} onChange={handleSearch} />
          </Grid>
          <Grid item="true" xs={12} md={4}>
            <TextField fullWidth select label="Category" value={category} onChange={handleCategory}>
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>{cat}</MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}><CircularProgress /></Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid item="true" xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
            {!category && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination count={pageCount || 1} page={page} onChange={(e, value) => setPage(value)} color="primary" />
              </Box>
            )}
          </>
        )}
      </Container>
    </ProtectedRoute>
  );
}
