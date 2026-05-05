'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Container, Typography, TextField, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, TablePagination, CircularProgress, Box } from '@mui/material';
import Navbar from '../../components/Navbar';
import ProtectedRoute from '../../components/ProtectedRoute';
import { useUserStore } from '../../store/userStore';

export default function UsersPage() {
  const { users, total, loading, fetchUsers } = useUserStore();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const limit = 10;

  const skip = useMemo(() => page * limit, [page]);

  useEffect(() => {
    fetchUsers({ limit, skip, search });
  }, [fetchUsers, limit, skip, search]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
    setPage(0);
  }, []);

  return (
    <ProtectedRoute>
      <Navbar />
      <Container sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>Users</Typography>
        <TextField fullWidth label="Search users" value={search} onChange={handleSearch} sx={{ mb: 3 }} />
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}><CircularProgress /></Box>
        ) : (
          <Paper>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Gender</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Company</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} hover>
                      <TableCell>{user.firstName} {user.lastName}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.gender}</TableCell>
                      <TableCell>{user.phone}</TableCell>
                      <TableCell>{user.company?.name}</TableCell>
                      <TableCell>
                        <Button size="small" variant="outlined" component={Link} href={`/users/${user.id}`}>View</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={total}
              page={page}
              rowsPerPage={limit}
              rowsPerPageOptions={[10]}
              onPageChange={(e, newPage) => setPage(newPage)}
            />
          </Paper>
        )}
      </Container>
    </ProtectedRoute>
  );
}
