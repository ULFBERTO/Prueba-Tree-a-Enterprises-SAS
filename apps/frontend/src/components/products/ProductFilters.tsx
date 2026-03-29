import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { t } from '@/i18n/es';
import { ProductFilters } from '@/types';

interface Props {
  filters: ProductFilters;
  onChange: (filters: Partial<ProductFilters>) => void;
  onSearch: () => void;
}

/** Zona de filtros: búsqueda por título y rango de fechas. */
export const ProductFiltersBar = ({ filters, onChange, onSearch }: Props) => {
  const handleClear = () => {
    onChange({ search: '', dateFrom: '', dateTo: '', offset: 0 });
    setTimeout(onSearch, 0);
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
      <TextField
        size="small"
        label={t.products.filters.searchPlaceholder}
        value={filters.search}
        onChange={(e) => onChange({ search: e.target.value })}
        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
        sx={{ minWidth: 220 }}
      />
      <TextField
        size="small"
        label={t.products.filters.dateFrom}
        type="date"
        value={filters.dateFrom}
        onChange={(e) => onChange({ dateFrom: e.target.value })}
        InputLabelProps={{ shrink: true }}
      />
      <TextField
        size="small"
        label={t.products.filters.dateTo}
        type="date"
        value={filters.dateTo}
        onChange={(e) => onChange({ dateTo: e.target.value })}
        InputLabelProps={{ shrink: true }}
      />
      <Button variant="contained" onClick={onSearch}>
        {t.common.search}
      </Button>
      <Button variant="outlined" onClick={handleClear}>
        {t.products.filters.clearFilters}
      </Button>
    </Box>
  );
};
