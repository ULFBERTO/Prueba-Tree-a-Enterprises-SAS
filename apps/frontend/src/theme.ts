import { createTheme } from '@mui/material/styles';

/**
 * Tema personalizado de Material UI.
 * Paleta oscura profesional con acento en azul-índigo.
 */
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3B5BDB',
      light: '#748FFC',
      dark: '#364FC7',
    },
    secondary: {
      main: '#F76707',
    },
    background: {
      default: '#F1F3F9',
      paper: '#FFFFFF',
    },
    success: { main: '#2F9E44' },
    warning: { main: '#F08C00' },
    error: { main: '#E03131' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          borderRadius: 12,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            fontWeight: 700,
            backgroundColor: '#F1F3F9',
          },
        },
      },
    },
  },
});
