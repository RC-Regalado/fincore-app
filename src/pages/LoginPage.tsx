import LockIcon from '@mui/icons-material/Lock';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ErrorAlert } from '../components/ErrorAlert';
import { useAuth } from '../features/auth/AuthProvider';
import { login } from '../features/auth/authService';

const loginSchema = z.object({
  accountNumber: z.string().min(1, 'Numero de cuenta es obligatorio.'),
  password: z.string().min(1, 'Contrasena es obligatoria.'),
});

type LoginForm = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { isAuthenticated, setSession } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const message = (location.state as { message?: string } | null)?.message;
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/';

  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { accountNumber: '', password: '' },
  });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (session) => {
      setSession(session);
      navigate(from, { replace: true });
    },
  });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', bgcolor: 'background.default', p: 2 }}>
      <Paper sx={{ width: '100%', maxWidth: 420, p: 4 }}>
        <Stack spacing={3}>
          <Stack spacing={1} alignItems="center">
            <LockIcon color="primary" fontSize="large" />
            <Typography variant="h5" component="h1">
              Iniciar sesion
            </Typography>
          </Stack>
          {message ? <Alert severity="warning">{message}</Alert> : null}
          <ErrorAlert error={mutation.error} />
          <Stack component="form" spacing={2} onSubmit={handleSubmit((values) => mutation.mutate(values))}>
            <Controller
              name="accountNumber"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="Numero de cuenta"
                  placeholder="ACC-001"
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  autoFocus
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="Contrasena"
                  type="password"
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                />
              )}
            />
            <Button type="submit" variant="contained" size="large" disabled={mutation.isPending}>
              Ingresar
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
