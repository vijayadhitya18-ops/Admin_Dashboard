'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Container, Typography, Card, CardContent, Avatar, Grid, Button, CircularProgress, Box } from '@mui/material';
import Navbar from '../../../components/Navbar';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { useUserStore } from '../../../store/userStore';

export default function UserDetailsPage() {
  const { id } = useParams();
  const { selectedUser, loading, fetchUserById } = useUserStore();

  useEffect(() => {
    fetchUserById(id);
  }, [fetchUserById, id]);

  return (
    <ProtectedRoute>
      <Navbar />
      <Container sx={{ py: 4 }}>
        <Button component={Link} href="/users" sx={{ mb: 2 }}>Back to Users</Button>
        {loading || !selectedUser ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}><CircularProgress /></Box>
        ) : (
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar src={selectedUser.image} sx={{ width: 90, height: 90 }} />
                <Box>
                  <Typography variant="h4">{selectedUser.firstName} {selectedUser.lastName}</Typography>
                  <Typography color="text.secondary">{selectedUser.email}</Typography>
                </Box>
              </Box>
              <Grid container spacing={2}>
                <Grid item="true" xs={12} md={6}><Typography><b>Phone:</b> {selectedUser.phone}</Typography></Grid>
                <Grid item="true" xs={12} md={6}><Typography><b>Gender:</b> {selectedUser.gender}</Typography></Grid>
                <Grid item="true" xs={12} md={6}><Typography><b>Age:</b> {selectedUser.age}</Typography></Grid>
                <Grid item="true" xs={12} md={6}><Typography><b>Company:</b> {selectedUser.company?.name}</Typography></Grid>
                <Grid item="true" xs={12}><Typography><b>Address:</b> {selectedUser.address?.address}, {selectedUser.address?.city}</Typography></Grid>
              </Grid>
            </CardContent>
          </Card>
        )}
      </Container>
    </ProtectedRoute>
  );
}
