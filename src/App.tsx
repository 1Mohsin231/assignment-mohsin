// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import React, { useState, useMemo } from 'react';
import {
  Container, Box, TextField, Typography, Button, ToggleButton,
  ToggleButtonGroup, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Card, CardContent, CardActions,
  Pagination, Stack, IconButton, Chip, InputAdornment, Tooltip,
  alpha, useTheme
} from '@mui/material';
import { ViewList, ViewModule, Edit, DeleteOutline, SearchRounded, AddRounded } from '@mui/icons-material';
import initialProducts from './data/products.json'; 
import type { Product, ViewMode } from './types/types';
import { useDebounce } from './hooks/useDebounce';
import ProductForm from './components/ProductForm';
import ViewModeSwitcher from './components/ViewModeSwitcher';

const App: React.FC = () => {
  const theme = useTheme();
  const [products, setProducts] = useState<Product[]>(initialProducts as Product[]);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const itemsPerPage = 6;
  const debouncedSearch = useDebounce(search, 500);

  // Filter and Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch, products]);

  // Pagination Logic
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, page]);

  const handleAddEdit = (data: Partial<Product>) => {
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...data } as Product : p));
    } else {
      const newProduct = { ...data, id: Date.now(), createdAt: new Date().toISOString(), isActive: true, tags: [] } as Product;
      setProducts([newProduct, ...products]);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
      py: 4
    }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 5, textAlign: 'center' }}>
          <Typography variant="h3" fontWeight="900" sx={{ mb: 1, background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Product Management</Typography>
          <Typography variant="subtitle1" color="text.secondary">Manage your product catalog with ease</Typography>
        </Box>

        {/* Controls */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
          flexWrap: 'wrap',
          gap: 2,
          p: 3,
          background: 'white',
          borderRadius: 3,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        }}>
          <TextField
            placeholder="Search products..."
            variant="outlined"
            size="small"
            sx={{
              minWidth: 300,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.primary.main, 0.05),
                transition: 'all 0.3s',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                }
              }
            }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchRounded sx={{ color: 'text.secondary' }} /></InputAdornment>,
            }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
          <Stack direction="row" spacing={2}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(_, val) => val && setViewMode(val)}
              size="small"
              sx={{
                backgroundColor: alpha(theme.palette.primary.main, 0.05),
                borderRadius: 2,
                p: 0.5,
                '& .MuiToggleButton-root': {
                  borderRadius: 1.5,
                  border: 'none',
                  '&.Mui-selected': {
                    backgroundColor: theme.palette.primary.main,
                    color: 'white',
                  }
                }
              }}
            >
              <ToggleButton value="list" title="List View"><ViewList /></ToggleButton>
              <ToggleButton value="card" title="Card View"><ViewModule /></ToggleButton>
            </ToggleButtonGroup>
            <Button 
              variant="contained" 
              startIcon={<AddRounded />}
              onClick={() => setIsFormOpen(true)}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 3,
                boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)',
                '&:hover': {
                  boxShadow: '0 6px 25px rgba(25, 118, 210, 0.4)',
                }
              }}
            >
              Add Product
            </Button>
          </Stack>
        </Box>

        {/* List View */}
        {viewMode === 'list' ? (
          <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', overflow: 'hidden' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ 
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  '& .MuiTableCell-head': {
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: theme.palette.primary.main,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }
                }}>
                  <TableCell>Name</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Stock</TableCell>
                  <TableCell align="center" width={100}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedProducts.map((product) => (
                  <TableRow 
                    key={product.id}
                    sx={{
                      transition: 'all 0.3s',
                      borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.primary.main, 0.04),
                      },
                      '&:last-child td': { border: 0 },
                    }}
                  >
                    <TableCell><strong>{product.name}</strong></TableCell>
                    <TableCell>
                      <Chip 
                        label={product.category} 
                        size="small" 
                        variant="outlined"
                        sx={{ borderRadius: 1 }}
                      />
                    </TableCell>
                    <TableCell><Typography fontWeight={700} color="primary">${product.price.toFixed(2)}</Typography></TableCell>
                    <TableCell>
                      <Chip 
                        label={`${product.stock} units`} 
                        size="small"
                        color={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
                        variant="filled"
                        sx={{ borderRadius: 1 }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Edit">
                        <IconButton 
                          size="small"
                          onClick={() => { setEditingProduct(product); setIsFormOpen(true); }}
                          sx={{ color: 'primary.main', '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.1) } }}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton 
                          size="small"
                          onClick={() => handleDelete(product.id)}
                          sx={{ color: 'error.main', '&:hover': { backgroundColor: alpha(theme.palette.error.main, 0.1) } }}
                        >
                          <DeleteOutline fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          /* Card View */
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
            {paginatedProducts.map(product => (
              <Card 
                key={product.id}
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  borderRadius: 3,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                    borderColor: theme.palette.primary.main,
                  },
                  overflow: 'hidden',
                }}
              >
                {/* Card Header */}
                <Box sx={{
                  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                  p: 2,
                  borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Chip 
                      label={product.category} 
                      size="small"
                      color="primary"
                      variant="filled"
                      sx={{ borderRadius: 1, fontWeight: 600 }}
                    />
                    <Typography variant="caption" color="text.secondary">#{product.id}</Typography>
                  </Box>
                </Box>

                <CardContent sx={{ flexGrow: 1, pt: 2.5 }}>
                  <Typography variant="h6" component="div" sx={{ fontWeight: 700, mb: 1 }}>{product.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: '40px' }}>{product.description || 'No description available'}</Typography>
                  
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    mt: 3,
                    pt: 2,
                    borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                  }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Price</Typography>
                      <Typography variant="h6" fontWeight={700} color="primary">${product.price.toFixed(2)}</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="caption" color="text.secondary">Stock</Typography>
                      <Chip 
                        label={`${product.stock} units`} 
                        size="small"
                        color={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
                        sx={{ mt: 0.5 }}
                      />
                    </Box>
                  </Box>
                </CardContent>

                <CardActions sx={{ justifyContent: 'flex-end', gap: 1, p: 2, borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}` }}>
                  <Tooltip title="Edit Product">
                    <IconButton 
                      size="small"
                      onClick={() => { setEditingProduct(product); setIsFormOpen(true); }}
                      sx={{ color: 'primary.main' }}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete Product">
                    <IconButton 
                      size="small"
                      onClick={() => handleDelete(product.id)}
                      sx={{ color: 'error.main' }}
                    >
                      <DeleteOutline fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </CardActions>
              </Card>
            ))}
          </Box>
        )}

        {/* Pagination */}
        {Math.ceil(filteredProducts.length / itemsPerPage) > 1 && (
          <Box sx={{ mt: 5, mb: 2, display: 'flex', justifyContent: 'center' }}>
            <Pagination 
              count={Math.ceil(filteredProducts.length / itemsPerPage)} 
              page={page} 
              onChange={(_, val) => setPage(val)} 
              color="primary"
              size="large"
              sx={{
                '& .MuiPaginationItem-root': {
                  borderRadius: 1.5,
                  fontWeight: 500,
                }
              }}
            />
          </Box>
        )}

        {/* Empty State */}
        {paginatedProducts.length === 0 && (
          <Box sx={{ 
            textAlign: 'center', 
            py: 8,
            px: 3,
            background: 'white',
            borderRadius: 3,
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
          }}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>No products found</Typography>
            <Typography variant="body2" color="text.secondary">Try adjusting your search filters</Typography>
          </Box>
        )}
      </Container>

      <ProductForm 
        open={isFormOpen} 
        onClose={() => { setIsFormOpen(false); setEditingProduct(null); }}
        onSubmit={handleAddEdit}
        initialData={editingProduct}
      />
    </Box>
  );
};

export default App;