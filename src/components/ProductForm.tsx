import React, { useEffect, useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Stack, Box, Typography, alpha, useTheme,
  InputAdornment
} from '@mui/material';
import { SaveRounded, CloseRounded, AttachMoney } from '@mui/icons-material';
import type { Product } from '../types/types';

interface ProductFormProps {
  open: boolean;
  onClose: () => void;  
  onSubmit: (product: Partial<Product>) => void;
  initialData?: Product | null;
}

const ProductForm: React.FC<ProductFormProps> = ({ open, onClose, onSubmit, initialData }) => {
  const theme = useTheme();
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '', price: 0, category: '', stock: 0, description: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) setFormData(initialData);
    else setFormData({ name: '', price: 0, category: '', stock: 0, description: '' });
    setErrors({});
  }, [initialData, open]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (Number(formData.price) <= 0) newErrors.price = 'Price must be greater than 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onSubmit(formData);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      fullWidth 
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
        }
      }}
    >
      {/* Header */}
      <DialogTitle sx={{
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
        fontSize: '1.5rem',
        fontWeight: 700,
        py: 3,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>{initialData ? '✏️ Edit Product' : '➕ Add New Product'}</span>
          <Button 
            onClick={onClose}
            variant="text"
            size="small"
            sx={{ minWidth: 'auto', p: 1 }}
          >
            <CloseRounded />
          </Button>
        </Box>
      </DialogTitle>

      <DialogContent dividers sx={{ py: 3 }}>
        <Stack spacing={3} sx={{ mt: 1 }}>
          {/* Product Name */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: theme.palette.primary.main }}>Product Name *</Typography>
            <TextField
              placeholder="Enter product name"
              fullWidth
              size="small"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.primary.main, 0.04),
                }
              }}
            />
          </Box>

          {/* Price */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: theme.palette.primary.main }}>Price *</Typography>
            <TextField
              placeholder="0.00"
              type="number"
              fullWidth
              size="small"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              error={!!errors.price}
              helperText={errors.price}
              InputProps={{
                startAdornment: <InputAdornment position="start"><AttachMoney sx={{ color: 'text.secondary' }} /></InputAdornment>,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.primary.main, 0.04),
                }
              }}
            />
          </Box>

          {/* Category */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: theme.palette.primary.main }}>Category *</Typography>
            <TextField
              placeholder="Select category"
              fullWidth
              size="small"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              error={!!errors.category}
              helperText={errors.category}
              select
              SelectProps={{
                native: true,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.primary.main, 0.04),
                }
              }}
            >
              <option value="">-- Select a category --</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Home & Garden">Home & Garden</option>
              <option value="Sports">Sports</option>
              <option value="Books">Books</option>
            </TextField>
          </Box>

          {/* Stock */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: theme.palette.primary.main }}>Stock Quantity</Typography>
            <TextField
              placeholder="0"
              type="number"
              fullWidth
              size="small"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.primary.main, 0.04),
                }
              }}
            />
          </Box>

          {/* Description */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: theme.palette.primary.main }}>Description</Typography>
            <TextField
              placeholder="Enter product description (optional)"
              multiline
              rows={3}
              fullWidth
              size="small"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.primary.main, 0.04),
                }
              }}
            />
          </Box>
        </Stack>
      </DialogContent>

      {/* Footer */}
      <DialogActions sx={{
        p: 2.5,
        gap: 1.5,
        borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
      }}>
        <Button 
          onClick={onClose}
          variant="outlined"
          startIcon={<CloseRounded />}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
        >
          Cancel
        </Button>
        <Button 
          variant="contained" 
          onClick={handleSubmit}
          startIcon={<SaveRounded />}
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
          Save Product
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductForm;