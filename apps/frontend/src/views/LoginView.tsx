import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import InventoryIcon from '@mui/icons-material/Inventory';
import { loginApi } from '@/api/auth.api';
import { useAuthStore } from '@/store/authStore';
import { t } from '@/i18n/es';

interface LoginForm {
  email: string;
  password: string;
}

export const LoginView = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [serverError, setServerError] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    setServerError('');
    try {
      const result = await loginApi(data.email, data.password);
      setAuth(result.user, result.accessToken, result.refreshToken);
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message || t.auth.invalidCredentials;
      setServerError(msg);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 400 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <InventoryIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
            <Typography variant="h5">{t.auth.loginTitle}</Typography>
            <Typography variant="body2" color="text.secondary">{t.auth.loginSubtitle}</Typography>
          </Box>

          {serverError && <Alert severity="error" sx={{ mb: 2 }}>{serverError}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <TextField
              fullWidth margin="normal" size="small"
              label={t.auth.email} type="email"
              error={!!errors.email} helperText={errors.email?.message}
              {...register('email', {
                required: t.auth.emailRequired,
                pattern: { value: /^\S+@\S+\.\S+$/, message: t.auth.emailInvalid },
              })}
            />
            <TextField
              fullWidth margin="normal" size="small"
              label={t.auth.password} type="password"
              error={!!errors.password} helperText={errors.password?.message}
              {...register('password', { required: t.auth.passwordRequired })}
            />
            <Button
              fullWidth type="submit" variant="contained"
              size="large" sx={{ mt: 2 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? t.common.loading : t.auth.login}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
