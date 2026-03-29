import { useMemo } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Chip from '@mui/material/Chip';
import dayjs from 'dayjs';
import { Product } from '@/types';
import { t } from '@/i18n/es';

interface Props {
  products: Product[];
}

/** Tabla compacta con los últimos 5 productos creados, ordenados por creationAt. */
export const RecentProductsTable = ({ products }: Props) => {
  const recent = useMemo(
    () =>
      [...products]
        .sort((a, b) => new Date(b.creationAt).getTime() - new Date(a.creationAt).getTime())
        .slice(0, 5),
    [products],
  );

  return (
    <Card>
      <CardHeader
        title={t.dashboard.recentProducts}
        subheader={t.dashboard.recentProductsSubtitle}
        titleTypographyProps={{ variant: 'h6' }}
      />
      <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>{t.products.fields.title}</TableCell>
              <TableCell>{t.products.fields.category}</TableCell>
              <TableCell align="right">{t.products.fields.price}</TableCell>
              <TableCell>{t.products.fields.creationAt}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recent.map((p) => (
              <TableRow key={p._id} hover>
                <TableCell>{p.title}</TableCell>
                <TableCell>
                  <Chip label={p.category} size="small" variant="outlined" />
                </TableCell>
                <TableCell align="right">${p.price.toFixed(2)}</TableCell>
                <TableCell>{dayjs(p.creationAt).format('DD/MM/YYYY')}</TableCell>
              </TableRow>
            ))}
            {recent.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  {t.common.noData}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};
