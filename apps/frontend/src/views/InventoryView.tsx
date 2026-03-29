import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { useSnackbar } from 'notistack';
import { useProductStore } from '@/store/productStore';
import { useProducts } from '@/hooks/useProducts';
import { ProductFiltersBar } from '@/components/products/ProductFilters';
import { ProductTable } from '@/components/products/ProductTable';
import { ProductForm } from '@/components/products/ProductForm';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Product, ProductFormData } from '@/types';
import { t } from '@/i18n/es';
import { useAuthStore } from '@/store/authStore';

export const InventoryView = () => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'ADMIN';
  const { enqueueSnackbar } = useSnackbar();

  const { products, total, loading, filters, setFilters, fetchProducts } = useProducts();
  const { createProduct, updateProduct, deleteProduct } = useProductStore();

  const [formOpen, setFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const handleSearch = () => fetchProducts(filters);

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setFormOpen(true);
  };

  const handleFormSubmit = async (data: ProductFormData) => {
    try {
      if (selectedProduct) {
        await updateProduct(selectedProduct._id, data);
        enqueueSnackbar(t.products.updateSuccess, { variant: 'success' });
      } else {
        await createProduct(data);
        enqueueSnackbar(t.products.createSuccess, { variant: 'success' });
      }
    } catch {
      enqueueSnackbar(t.common.error, { variant: 'error' });
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct(deleteTarget._id);
      enqueueSnackbar(t.products.deleteSuccess, { variant: 'success' });
    } catch {
      enqueueSnackbar(t.common.error, { variant: 'error' });
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">{t.products.title}</Typography>
        {isAdmin && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreate}>
            {t.products.newProduct}
          </Button>
        )}
      </Box>

      <ProductFiltersBar filters={filters} onChange={setFilters} onSearch={handleSearch} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <ProductTable
          products={products}
          total={total}
          offset={filters.offset}
          limit={filters.limit}
          onEdit={handleEdit}
          onDelete={setDeleteTarget}
          onPageChange={(offset, limit) => {
            setFilters({ offset, limit });
            fetchProducts({ ...filters, offset, limit });
          }}
        />
      )}

      <ProductForm
        open={formOpen}
        product={selectedProduct}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={t.products.deleteConfirm}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
};
