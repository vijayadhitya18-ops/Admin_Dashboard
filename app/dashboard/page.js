'use client';

import { Box, Container, Grid, Card, CardContent, Typography, Button } from '@mui/material';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <Navbar />
      <Container sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>Dashboard</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Welcome to the admin dashboard. Manage users and products from here.
        </Typography>
        <Grid container spacing={3}>
          <Grid item="true" xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5">Users Management</Typography>
                <Typography color="text.secondary" sx={{ my: 2 }}>
                  View users, search users, paginate records, and open full user details.
                </Typography>
                <Button variant="contained" component={Link} href="/users">Go to Users</Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item="true" xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5">Products Management</Typography>
                <Typography color="text.secondary" sx={{ my: 2 }}>
                  View products, search, filter by category, paginate, and open product details.
                </Typography>
                <Button variant="contained" component={Link} href="/products">Go to Products</Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </ProtectedRoute>
  );
}
