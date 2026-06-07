import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ErrorAlert } from '../components/ErrorAlert';
import { useAuth } from '../features/auth/AuthProvider';
import { useAccountMutations } from '../hooks/useAccounts';

const createAccountSchema = z.object({
  accountNumber: z.string().min(1, 'Numero es obligatorio.'),
  name: z.string().min(1, 'Nombre es obligatorio.'),
  balance: z.coerce.number().min(0, 'Balance debe ser mayor o igual a cero.'),
  password: z.string().min(1, 'Contrasena es obligatoria.'),
});

type CreateAccountForm = z.infer<typeof createAccountSchema>;

export function AccountCreatePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { createAccount } = useAccountMutations();
  const form = useForm<CreateAccountForm>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      accountNumber: '',
      name: '',
      balance: 0,
      password: '',
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    createAccount.mutate(
      {
        accountNumber: values.accountNumber,
        name: values.name,
        balance: values.balance,
        password: values.password,
      },
      {
        onSuccess: () => navigate(isAuthenticated ? '/accounts' : '/login'),
      },
    );
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: { xs: 2, md: 4 } }}>
      <Stack spacing={3} sx={{ maxWidth: 760, mx: 'auto' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
          <Typography variant="h4">Registrar cuenta</Typography>
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(isAuthenticated ? '/accounts' : '/login')}>
            Volver
          </Button>
        </Stack>

        <ErrorAlert error={createAccount.error} />

        <Card>
          <CardContent>
            <Box component="form" onSubmit={onSubmit}>
              <Stack spacing={2}>
                <Controller
                  name="accountNumber"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <TextField {...field} label="Numero" error={Boolean(fieldState.error)} helperText={fieldState.error?.message} autoFocus />
                  )}
                />
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <TextField {...field} label="Nombre" error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                  )}
                />
                <Controller
                  name="balance"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <TextField
                      {...field}
                      label="Balance"
                      type="number"
                      error={Boolean(fieldState.error)}
                      helperText={fieldState.error?.message}
                    />
                  )}
                />
                <Controller
                  name="password"
                  control={form.control}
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
                <Stack direction="row" justifyContent="flex-end" spacing={1}>
                  <Button onClick={() => navigate(isAuthenticated ? '/accounts' : '/login')} disabled={createAccount.isPending}>
                    Cancelar
                  </Button>
                  <Button startIcon={<SaveIcon />} type="submit" variant="contained" disabled={createAccount.isPending}>
                    Guardar
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
