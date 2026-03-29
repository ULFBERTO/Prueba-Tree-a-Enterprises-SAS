import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { User, UserFormData } from '@/types';
import { t } from '@/i18n/es';

interface Props {
  open: boolean;
  user?: User | null;
  onClose: () => void;
  onSubmit: (data: UserFormData) => Promise<void>;
}

export const UserForm = ({ open, user, onClose, onSubmit }: Props) => {
  const isEdit = Boolean(user);

  const { register, handleSubmit, reset, control, formState: { errors, isSubmitting } } =
    useForm<UserFormData>({ defaultValues: { name: '', email: '', password: '', role: 'USER' } });

  useEffect(() => {
    if (user) {
      reset({ name: user.name, email: user.email, password: '', role: user.role });
    } else {
      reset({ name: '', email: '', password: '', role: 'USER' });
    }
  }, [user, reset]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>{isEdit ? t.users.editUser : t.users.newUser}</DialogTitle>
      <Box component="form" onSubmit={handleSubmit(async (data) => { await onSubmit(data); onClose(); })}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth size="small" label={t.users.fields.name}
                error={!!errors.name} helperText={errors.name?.message}
                {...register('name', { required: 'El nombre es obligatorio' })} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth size="small" label={t.users.fields.email}
                error={!!errors.email} helperText={errors.email?.message}
                {...register('email', {
                  required: 'El email es obligatorio',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email inválido' },
                })} />
            </Grid>
            {!isEdit && (
              <Grid item xs={12}>
                <TextField fullWidth size="small" type="password" label={t.auth.password}
                  error={!!errors.password} helperText={errors.password?.message}
                  {...register('password', {
                    required: !isEdit ? 'La contraseña es obligatoria' : false,
                    minLength: { value: 6, message: 'Mínimo 6 caracteres' },
                  })} />
              </Grid>
            )}
            <Grid item xs={12}>
              <FormControl fullWidth size="small" error={!!errors.role}>
                <InputLabel>{t.users.fields.role}</InputLabel>
                <Controller name="role" control={control} rules={{ required: true }}
                  render={({ field }) => (
                    <Select {...field} label={t.users.fields.role}>
                      <MenuItem value="ADMIN">ADMIN</MenuItem>
                      <MenuItem value="USER">USER</MenuItem>
                    </Select>
                  )} />
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>{t.common.cancel}</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? t.common.loading : t.common.save}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
