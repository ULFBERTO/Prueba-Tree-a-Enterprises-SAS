import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import BrokenImageIcon from '@mui/icons-material/BrokenImage';
import dayjs from 'dayjs';
import { useState } from 'react';
import { Product } from '@/types';
import { t } from '@/i18n/es';
import { useAuthStore } from '@/store/authStore';

interface Props {
  products: Product[];
  total: number;
  offset: number;
  limit: number;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onPageChange: (offset: number, limit: number) => void;
}

export const ProductTable = ({ products, total, offset, limit, onEdit, onDelete, onPageChange }: Props) => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'ADMIN';
  const page = Math.floor(offset / limit);

  return (
    <Paper>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>{t.products.fields.title}</TableCell>
              <TableCell>{t.products.fields.category}</TableCell>
              <TableCell align="right">{t.products.fields.price}</TableCell>
              <TableCell align="right">{t.products.fields.stock}</TableCell>
              <TableCell>{t.products.fields.creationAt}</TableCell>
              {isAdmin && <TableCell align="center">{t.common.actions}</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">{t.common.noData}</TableCell>
              </TableRow>
            )}
            {products.map((product) => (
              <TableRow key={product._id} hover>
                <TableCell sx={{ width: 48, p: 0.5 }}>
                  <Avatar
                    src={product.images?.[0] || ''}
                    variant="rounded"
                    sx={{ width: 36, height: 36 }}
                  >
                    <BrokenImageIcon fontSize="small" />
                  </Avatar>
                </TableCell>
                <TableCell sx={{ maxWidth: 180 }}>
                  <Tooltip title={product.title}>
                    <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {product.title}
                    </span>
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Chip label={product.category} size="small" variant="outlined" />
                </TableCell>
                <TableCell align="right">${product.price.toFixed(2)}</TableCell>
                <TableCell align="right">{product.stock}</TableCell>
                <TableCell>{dayjs(product.creationAt).format('DD/MM/YYYY')}</TableCell>
                {isAdmin && (
                  <TableCell align="center">
                    <Tooltip title={t.common.edit}>
                      <IconButton size="small" onClick={() => onEdit(product)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title={t.common.delete}>
                      <IconButton size="small" color="error" onClick={() => onDelete(product)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                )}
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
        onPageChange={(_e, newPage) => onPageChange(newPage * limit, limit)}
        onRowsPerPageChange={(e) => onPageChange(0, Number(e.target.value))}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage={t.common.rowsPerPage}
      />
    </Paper>
  );
};
