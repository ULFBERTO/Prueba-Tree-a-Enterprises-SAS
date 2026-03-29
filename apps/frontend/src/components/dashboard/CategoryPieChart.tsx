import { useMemo } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Box from '@mui/material/Box';
import { ResponsivePie } from '@nivo/pie';
import { Product } from '@/types';
import { t } from '@/i18n/es';

interface Props {
  products: Product[];
}

/**
 * Gráfico de torta (Nivo ResponsivePie) mostrando la distribución de productos por categoría.
 */
export const CategoryPieChart = ({ products }: Props) => {
  const data = useMemo(() => {
    const counts = products.reduce<Record<string, number>>((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts).map(([id, value]) => ({ id, label: id, value }));
  }, [products]);

  return (
    <Card sx={{ height: 360 }}>
      <CardHeader title={t.dashboard.categoryDistribution} titleTypographyProps={{ variant: 'h6' }} />
      <CardContent sx={{ height: 290 }}>
        {data.length === 0 ? (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            Sin datos
          </Box>
        ) : (
          <ResponsivePie
            data={data}
            margin={{ top: 10, right: 80, bottom: 40, left: 80 }}
            innerRadius={0.5}
            padAngle={0.7}
            cornerRadius={3}
            activeOuterRadiusOffset={8}
            colors={{ scheme: 'set2' }}
            borderWidth={1}
            borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
            arcLinkLabelsSkipAngle={10}
            arcLinkLabelsTextColor="#555"
            arcLinkLabelsThickness={2}
            arcLabelsSkipAngle={10}
            legends={[
              {
                anchor: 'bottom',
                direction: 'row',
                justify: false,
                translateY: 40,
                itemWidth: 80,
                itemHeight: 18,
                itemsSpacing: 0,
                symbolSize: 12,
                symbolShape: 'circle',
              },
            ]}
          />
        )}
      </CardContent>
    </Card>
  );
};
