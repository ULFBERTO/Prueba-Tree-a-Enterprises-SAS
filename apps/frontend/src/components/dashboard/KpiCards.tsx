import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import InventoryIcon from '@mui/icons-material/Inventory';
import CategoryIcon from '@mui/icons-material/Category';
import Decimal from 'decimal.js';
import { Product } from '@/types';
import { t } from '@/i18n/es';
import { useMemo } from 'react';

interface Props {
  products: Product[];
}

interface KpiCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const KpiCard = ({ title, value, icon, color }: KpiCardProps) => (
  <Card>
    <CardContent>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {title}
          </Typography>
          <Typography variant="h5" fontWeight={700}>
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            bgcolor: `${color}22`,
            p: 1,
            borderRadius: 2,
            color,
            display: 'flex',
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

/**
 * Zona de KPIs del dashboard.
 * Usa decimal.js para calcular el valor total del inventario con precisión financiera.
 */
export const KpiCards = ({ products }: Props) => {
  const { totalProducts, totalValue, topCategory } = useMemo(() => {
    const total = products.length;

    // Valor total: suma de precio * stock por producto usando Decimal para precisión
    const totalValue = products.reduce((acc, p) => {
      return acc.plus(new Decimal(p.price).times(p.stock));
    }, new Decimal(0));

    // Categoría con mayor stock total
    const stockByCategory = products.reduce<Record<string, number>>((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + p.stock;
      return acc;
    }, {});

    const topCategory =
      Object.entries(stockByCategory).sort(([, a], [, b]) => b - a)[0]?.[0] ?? '—';

    return {
      totalProducts: total,
      totalValue: `$${totalValue.toFixed(2)}`,
      topCategory,
    };
  }, [products]);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={4}>
        <KpiCard
          title={t.dashboard.totalProducts}
          value={String(totalProducts)}
          icon={<InventoryIcon />}
          color="#3B5BDB"
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <KpiCard
          title={t.dashboard.totalInventoryValue}
          value={totalValue}
          icon={<TrendingUpIcon />}
          color="#2F9E44"
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <KpiCard
          title={t.dashboard.topCategory}
          value={topCategory}
          icon={<CategoryIcon />}
          color="#F08C00"
        />
      </Grid>
    </Grid>
  );
};
