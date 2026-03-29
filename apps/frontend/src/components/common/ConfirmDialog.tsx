import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { t } from '@/i18n/es';

interface Props {
  open: boolean;
  title?: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Diálogo de confirmación reutilizable */
export const ConfirmDialog = ({ open, title = t.common.confirm, message, onConfirm, onCancel }: Props) => (
  <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
    <DialogTitle>{title}</DialogTitle>
    <DialogContent>
      <DialogContentText>{message}</DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button onClick={onCancel}>{t.common.cancel}</Button>
      <Button onClick={onConfirm} color="error" variant="contained">
        {t.common.yes}
      </Button>
    </DialogActions>
  </Dialog>
);
