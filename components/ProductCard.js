'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardMedia, CardContent, Typography, Button, Box, Rating } from '@mui/material';

function ProductCard({ product }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia component="img" height="180" image={product.thumbnail} alt={product.title} sx={{ objectFit: 'contain', p: 2 }} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" noWrap>{product.title}</Typography>
        <Typography color="text.secondary">{product.category}</Typography>
        <Typography variant="h6" sx={{ mt: 1 }}>${product.price}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1 }}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" />
          <Typography variant="body2">{product.rating}</Typography>
        </Box>
        <Button fullWidth variant="contained" component={Link} href={`/products/${product.id}`}>
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}

export default React.memo(ProductCard);
