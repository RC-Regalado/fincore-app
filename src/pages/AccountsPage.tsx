import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import BlockIcon from '@mui/icons-material/Block';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { AccountStatus, type AccountResponse } from '../api/generated';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { ErrorAlert } from '../components/ErrorAlert';
import { StatusChip } from '../components/StatusChip';
import { useAccountMutations, useAccounts } from '../hooks/useAccounts';
import { formatCurrency } from '../utils/format';

const accountSchema = z.object({
  accountNumber: z.string().min(1, 'Numero es obligatorio.'),
  name: z.string().min(1, 'Nombre es obligatorio.'),
  balance: z.coerce.number().min(0, 'Balance debe ser mayor o igual a cero.').optional(),
});

type AccountForm = z.infer<typeof accountSchema>;

export function AccountsPage() {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [nameFilter, setNameFilter] = useState('');
  const [numberFilter, setNumberFilter] = useState('');
  const [editingAccount, setEditingAccount] = useState<AccountResponse | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [deactivateTarget, setDeactivateTarget] = useState<AccountResponse | null>(null);
  const search = useMemo(() => [nameFilter, numberFilter].filter(Boolean).join(' ') || undefined, [nameFilter, numberFilter]);
  const { data, isLoading, error } = useAccounts({ page: page + 1, pageSize, search });
  const mutations = useAccountMutations();

  const form = useForm<AccountForm>({
    resolver: zodResolver(accountSchema),
    defaultValues: { accountNumber: '', name: '', balance: 0 },
  });

  const openCreate = () => {
    setEditingAccount(null);
    form.reset({ accountNumber: '', name: '', balance: 0 });
    setDialogOpen(true);
  };

  const openEdit = (account: AccountResponse) => {
    setEditingAccount(account);
    form.reset({ accountNumber: account.accountNumber ?? '', name: account.name ?? '', balance: account.balance ?? 0 });
    setDialogOpen(true);
  };

  const onSubmit = form.handleSubmit((values) => {
    if (editingAccount?.id) {
      mutations.updateAccount.mutate(
        { id: editingAccount.id, input: { accountNumber: values.accountNumber, name: values.name } },
        { onSuccess: () => setDialogOpen(false) },
      );
      return;
    }

    mutations.createAccount.mutate(
      { accountNumber: values.accountNumber, name: values.name, balance: values.balance ?? 0 },
      { onSuccess: () => setDialogOpen(false) },
    );
  });

  const mutationError = mutations.createAccount.error ?? mutations.updateAccount.error ?? mutations.deactivateAccount.error;
  const rows = data?.items ?? [];

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
        <Typography variant="h4">Cuentas</Typography>
        <Button startIcon={<AddIcon />} variant="contained" onClick={openCreate}>
          Crear
        </Button>
      </Stack>

      <Paper sx={{ p: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField label="Nombre" value={nameFilter} onChange={(event) => setNameFilter(event.target.value)} fullWidth />
          <TextField label="Numero" value={numberFilter} onChange={(event) => setNumberFilter(event.target.value)} fullWidth />
        </Stack>
      </Paper>

      <ErrorAlert error={error} />
      <ErrorAlert error={mutationError} />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Numero</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Balance</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading
              ? Array.from({ length: pageSize }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={5}>
                      <Skeleton height={34} />
                    </TableCell>
                  </TableRow>
                ))
              : rows.map((account) => (
                  <TableRow key={account.id}>
                    <TableCell>{account.accountNumber}</TableCell>
                    <TableCell>{account.name}</TableCell>
                    <TableCell>{formatCurrency(account.balance)}</TableCell>
                    <TableCell>
                      <StatusChip value={account.status} />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Editar">
                        <IconButton onClick={() => openEdit(account)}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Desactivar">
                        <span>
                          <IconButton
                            onClick={() => setDeactivateTarget(account)}
                            disabled={account.status === AccountStatus.Inactive}
                            color="warning"
                          >
                            <BlockIcon />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
            {!isLoading && rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>
                  <Alert severity="info">No hay cuentas para mostrar.</Alert>
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={data?.totalItems ?? 0}
          page={page}
          rowsPerPage={pageSize}
          onPageChange={(_, nextPage) => setPage(nextPage)}
          onRowsPerPageChange={(event) => {
            setPageSize(Number(event.target.value));
            setPage(0);
          }}
        />
      </TableContainer>

      <Dialog open={isDialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingAccount ? 'Editar cuenta' : 'Crear cuenta'}</DialogTitle>
        <Box component="form" onSubmit={onSubmit}>
          <DialogContent>
            <Stack spacing={2}>
              <Controller
                name="accountNumber"
                control={form.control}
                render={({ field, fieldState }) => (
                  <TextField {...field} label="Numero" error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                )}
              />
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <TextField {...field} label="Nombre" error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                )}
              />
              {!editingAccount ? (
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
              ) : null}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="contained" disabled={mutations.createAccount.isPending || mutations.updateAccount.isPending}>
              Guardar
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deactivateTarget)}
        title="Desactivar cuenta"
        message={`Se desactivara la cuenta ${deactivateTarget?.accountNumber ?? ''}.`}
        confirmLabel="Desactivar"
        loading={mutations.deactivateAccount.isPending}
        onCancel={() => setDeactivateTarget(null)}
        onConfirm={() => {
          if (deactivateTarget?.id) {
            mutations.deactivateAccount.mutate(deactivateTarget.id, { onSuccess: () => setDeactivateTarget(null) });
          }
        }}
      />
    </Stack>
  );
}
