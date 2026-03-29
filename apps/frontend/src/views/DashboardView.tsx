import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { useEffect } from 'react';
import { useProductStore } from '@/store/productStore';
import { KpiCards } from '@/components/dashboard/KpiCards';
import { CategoryPieChart } from '@/components/dashboard/CategoryPieChart';
import { TopPricesBarChart } from '@/components/dashboard/TopPricesBarChart';
import { RecentProductsTable } from '@/components/dashboard/RecentProductsTable';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { t } from '@/i18n/es';

export const DashboardView = () => {
  const { products, loading, fetchProducts } = useProductStore();

  useEffect(() => {
    // Carga todos los productos para calcular métricas (limit alto)
    fetchProducts({ offset: 0, limit: 100 });
  }, []);

  if (loading && products.length === 0) return <LoadingSpinner />;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>{t.dashboard.title}</Typography>

      {/* KPIs */}
      <KpiCards products={products} />

      {/* Gráficos */}
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} md={5}>
          <CategoryPieChart products={products} />
        </Grid>
        <Grid item xs={12} md={7}>
          <TopPricesBarChart products={products} />
        </Grid>
      </Grid>

      {/* Actividad reciente */}
      <Box sx={{ mt: 3 }}>
        <RecentProductsTable products={products} />
      </Box>
    </Box>
  );
};
