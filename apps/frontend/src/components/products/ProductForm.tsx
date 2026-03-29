import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { Product, ProductFormData, PRODUCT_CATEGORIES } from '@/types';
import { ImagePreview } from '@/components/common/ImagePreview';
import { t } from '@/i18n/es';

interface Props {
  open: boolean;
  product?: Product | null;
  onClose: () => void;
  onSubmit: (data: ProductFormData) => Promise<void>;
}

/**
 * Formulario de creación/edición de producto.
 * Sirve para CREAR (product=null) y EDITAR (product=ProductData).
 */
export const ProductForm = ({ open, product, onClose, onSubmit }: Props) => {
  const isEdit = Boolean(product);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    defaultValues: {
      title: '',
      description: '',
      price: 0,
      category: 'Electrónicos',
      images: '',
      stock: 0,
      sku: '',
    },
  });

  // Pre-carga datos cuando se edita
  useEffect(() => {
    if (product) {
      reset({
        title: product.title,
        description: product.description,
        price: product.price,
        category: product.category,
        images: product.images?.[0] || '',
        stock: product.stock,
        sku: product.sku || '',
      });
    } else {
      reset({ title: '', description: '', price: 0, category: 'Electrónicos', images: '', stock: 0, sku: '' });
    }
  }, [product, reset]);

  const imageUrl = watch('images');

  const handleFormSubmit = async (data: ProductFormData) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isEdit ? t.products.editProduct : t.products.newProduct}</DialogTitle>
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                size="small"
                label={t.products.fields.title}
                error={!!errors.title}
                helperText={errors.title?.message}
                {...register('title', { required: 'El título es obligatorio' })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                size="small"
                multiline
                rows={3}
                label={t.products.fields.description}
                error={!!errors.description}
                helperText={errors.description?.message}
                {...register('description', { required: 'La descripción es obligatoria' })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label={t.products.fields.price}
                error={!!errors.price}
                helperText={errors.price?.message}
                {...register('price', {
                  required: 'El precio es obligatorio',
                  min: { value: 0, message: 'Debe ser ≥ 0' },
                  valueAsNumber: true,
                })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label={t.products.fields.stock}
                error={!!errors.stock}
                helperText={errors.stock?.message}
                {...register('stock', {
                  required: 'El stock es obligatorio',
                  min: { value: 0, message: 'Debe ser ≥ 0' },
                  valueAsNumber: true,
                })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth size="small" error={!!errors.category}>
                <InputLabel>{t.products.fields.category}</InputLabel>
                <Controller
                  name="category"
                  control={control}
                  rules={{ required: 'La categoría es obligatoria' }}
                  render={({ field }) => (
                    <Select {...field} label={t.products.fields.category}>
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {errors.category && <FormHelperText>{errors.category.message}</FormHelperText>}
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                size="small"
                label={t.products.fields.images}
                placeholder="https://ejemplo.com/imagen.jpg"
                {...register('images')}
              />
            </Grid>
            {imageUrl && (
              <Grid item xs={12}>
                <ImagePreview url={imageUrl} />
              </Grid>
            )}
            <Grid item xs={12}>
              <TextField
                fullWidth
                size="small"
                label={t.products.fields.sku}
                {...register('sku')}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>{t.common.cancel}</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? t.common.loading : t.common.save}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
