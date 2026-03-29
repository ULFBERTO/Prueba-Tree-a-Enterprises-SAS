import { useMemo } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Box from '@mui/material/Box';
import { ResponsiveBar } from '@nivo/bar';
import { Product } from '@/types';
import { t } from '@/i18n/es';

interface Props {
  products: Product[];
}

/**
 * Gráfico de barras (Nivo ResponsiveBar) con el Top 5 de productos más caros.
 */
export const TopPricesBarChart = ({ products }: Props) => {
  const data = useMemo(() => {
    return [...products]
      .sort((a, b) => b.price - a.price)
      .slice(0, 5)
      .map((p) => ({
        product: p.title.length > 15 ? p.title.slice(0, 15) + '…' : p.title,
        precio: p.price,
      }));
  }, [products]);

  return (
    <Card sx={{ height: 360 }}>
      <CardHeader title={t.dashboard.topPrices} titleTypographyProps={{ variant: 'h6' }} />
      <CardContent sx={{ height: 290 }}>
        {data.length === 0 ? (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            Sin datos
          </Box>
        ) : (
          <ResponsiveBar
            data={data}
            keys={['precio']}
            indexBy="product"
            margin={{ top: 10, right: 20, bottom: 60, left: 70 }}
            padding={0.3}
            colors={{ scheme: 'set2' }}
            axisBottom={{
              tickSize: 5,
              tickPadding: 5,
              tickRotation: -20,
            }}
            axisLeft={{
              tickSize: 5,
              tickPadding: 5,
              format: (v) => `$${v}`,
            }}
            label={(d) => `$${d.value}`}
            labelSkipHeight={16}
          />
        )}
      </CardContent>
    </Card>
  );
};
