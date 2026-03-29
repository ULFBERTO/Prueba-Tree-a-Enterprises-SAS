import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import BrokenImageIcon from '@mui/icons-material/BrokenImage';

interface Props {
  url: string;
}

/** Previsualización de imagen con fallback si la URL es inválida */
export const ImagePreview = ({ url }: Props) => {
  const [hasError, setHasError] = useState(false);

  if (!url) return null;

  if (hasError) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: 120,
          bgcolor: 'grey.100',
          borderRadius: 2,
          border: '1px dashed',
          borderColor: 'grey.300',
        }}
      >
        <BrokenImageIcon sx={{ color: 'grey.400', mb: 0.5 }} />
        <Typography variant="caption" color="text.disabled">
          Imagen no disponible
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={url}
      alt="Preview"
      onError={() => setHasError(true)}
      sx={{
        width: '100%',
        height: 120,
        objectFit: 'cover',
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
      }}
    />
  );
};
