'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Container, Typography, Card, CardContent, Grid, Button, Box, CircularProgress, Rating, Chip } from '@mui/material';
import Navbar from '../../../components/Navbar';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { useProductStore } from '../../../store/productStore';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { selectedProduct, loading, fetchProductById } = useProductStore();
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    fetchProductById(id);
  }, [fetchProductById, id]);

  return (
    <ProtectedRoute>
      <Navbar />
      <Container sx={{ py: 4 }}>
        <Button component={Link} href="/products" sx={{ mb: 2 }}>Back to Products</Button>
        {loading || !selectedProduct ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}><CircularProgress /></Box>
        ) : (
          <Card>
            <CardContent>
              <Grid container spacing={4}>
                <Grid item="true" xs={12} md={6}>
                  <Box component="img" src={selectedProduct.images?.[imageIndex] || selectedProduct.thumbnail} alt={selectedProduct.title} sx={{ width: '100%', height: 350, objectFit: 'contain', bgcolor: '#fafafa', borderRadius: 2 }} />
                  <Box sx={{ display: 'flex', gap: 1, mt: 2, overflowX: 'auto' }}>
                    {selectedProduct.images?.map((img, index) => (
                      <Box key={img} component="img" src={img} onClick={() => setImageIndex(index)} sx={{ width: 70, height: 70, objectFit: 'contain', border: imageIndex === index ? '2px solid #1565c0' : '1px solid #ddd', borderRadius: 1, cursor: 'pointer' }} />
                    ))}
                  </Box>
                </Grid>
                <Grid xs={12} md={6}>
                  <Typography variant="h4" gutterBottom>{selectedProduct.title}</Typography>
                  <Chip label={selectedProduct.category} sx={{ mb: 2 }} />
                  <Typography variant="h5" color="primary" gutterBottom>${selectedProduct.price}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Rating value={selectedProduct.rating} precision={0.1} readOnly />
                    <Typography>{selectedProduct.rating}</Typography>
                  </Box>
                  <Typography sx={{ mb: 2 }}>{selectedProduct.description}</Typography>
                  <Typography><b>Brand:</b> {selectedProduct.brand || 'N/A'}</Typography>
                  <Typography><b>Stock:</b> {selectedProduct.stock}</Typography>
                  <Typography><b>Discount:</b> {selectedProduct.discountPercentage}%</Typography>
                  <Typography><b>Warranty:</b> {selectedProduct.warrantyInformation || 'N/A'}</Typography>
                  <Typography><b>Shipping:</b> {selectedProduct.shippingInformation || 'N/A'}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}
      </Container>
    </ProtectedRoute>
  );
}
