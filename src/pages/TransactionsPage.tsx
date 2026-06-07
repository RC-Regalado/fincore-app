import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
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
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { AccountStatus, TransactionStatus, TransactionType } from '../api/generated';
import { ErrorAlert } from '../components/ErrorAlert';
import { StatusChip } from '../components/StatusChip';
import { useAccounts } from '../hooks/useAccounts';
import { useTransactionMutations, useTransactions } from '../hooks/useTransactions';
import { formatCurrency, formatDate, toDateTimeFilter } from '../utils/format';

const transactionSchema = z.object({
  sourceAccountId: z.string().min(1, 'Cuenta origen es obligatoria.'),
  destinationAccountId: z.string().optional(),
  type: z.nativeEnum(TransactionType),
  amount: z.coerce.number().positive('Monto debe ser mayor a cero.'),
});

type TransactionForm = z.infer<typeof transactionSchema>;

export function TransactionsPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [status, setStatus] = useState<TransactionStatus | ''>('');
  const [type, setType] = useState<TransactionType | ''>('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [isDialogOpen, setDialogOpen] = useState(false);
  const filters = {
    page: page + 1,
    pageSize,
    status: status || undefined,
    type: type || undefined,
    fromDate: toDateTimeFilter(fromDate),
    toDate: toDateTimeFilter(toDate),
  };
  const { data, isLoading, error } = useTransactions(filters);
  const accounts = useAccounts({ page: 1, pageSize: 1000 });
  const mutations = useTransactionMutations();

  const form = useForm<TransactionForm>({
    resolver: zodResolver(transactionSchema),
    defaultValues: { sourceAccountId: '', destinationAccountId: '', type: TransactionType.Transfer, amount: 0 },
  });

  const activeAccounts = (accounts.data?.items ?? []).filter((account) => account.status === AccountStatus.Active);
  const rows = data?.items ?? [];

  const onSubmit = form.handleSubmit((values) => {
    mutations.createTransaction.mutate(
      {
        sourceAccountId: values.sourceAccountId,
        destinationAccountId: values.destinationAccountId || null,
        type: values.type,
        amount: values.amount,
      },
      {
        onSuccess: () => {
          form.reset({ sourceAccountId: '', destinationAccountId: '', type: TransactionType.Transfer, amount: 0 });
          setDialogOpen(false);
        },
      },
    );
  });

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
        <Typography variant="h4">Transacciones</Typography>
        <Button startIcon={<AddIcon />} variant="contained" onClick={() => setDialogOpen(true)}>
          Crear transaccion
        </Button>
      </Stack>

      <Paper sx={{ p: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <FormControl fullWidth>
            <InputLabel>Estado</InputLabel>
            <Select label="Estado" value={status} onChange={(event) => setStatus(event.target.value as TransactionStatus | '')}>
              <MenuItem value="">Todos</MenuItem>
              {Object.values(TransactionStatus).map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Tipo</InputLabel>
            <Select label="Tipo" value={type} onChange={(event) => setType(event.target.value as TransactionType | '')}>
              <MenuItem value="">Todos</MenuItem>
              {Object.values(TransactionType).map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField label="Fecha inicial" type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} InputLabelProps={{ shrink: true }} fullWidth />
          <TextField label="Fecha final" type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} InputLabelProps={{ shrink: true }} fullWidth />
        </Stack>
      </Paper>

      <ErrorAlert error={error} />
      <ErrorAlert error={mutations.createTransaction.error} />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Cuenta origen</TableCell>
              <TableCell>Cuenta destino</TableCell>
              <TableCell>Tipo</TableCell>
              <TableCell>Monto</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Fecha</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading
              ? Array.from({ length: pageSize }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={7}>
                      <Skeleton height={34} />
                    </TableCell>
                  </TableRow>
                ))
              : rows.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>{transaction.sourceAccountNumber}</TableCell>
                    <TableCell>{transaction.destinationAccountNumber ?? '-'}</TableCell>
                    <TableCell>{transaction.type}</TableCell>
                    <TableCell>{formatCurrency(transaction.amount)}</TableCell>
                    <TableCell>
                      <StatusChip value={transaction.status} />
                    </TableCell>
                    <TableCell>{formatDate(transaction.createdAt)}</TableCell>
                    <TableCell align="right">
                      <Tooltip title="Ver detalle">
                        <IconButton onClick={() => navigate(`/transactions/${transaction.id}`)}>
                          <VisibilityIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
            {!isLoading && rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <Alert severity="info">No hay transacciones para mostrar.</Alert>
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
        <DialogTitle>Crear transaccion</DialogTitle>
        <Box component="form" onSubmit={onSubmit}>
          <DialogContent>
            <Stack spacing={2}>
              <Controller
                name="sourceAccountId"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FormControl fullWidth error={Boolean(fieldState.error)}>
                    <InputLabel>Cuenta origen</InputLabel>
                    <Select {...field} label="Cuenta origen">
                      {activeAccounts.map((account) => (
                        <MenuItem key={account.id} value={account.id}>
                          {account.accountNumber} - {account.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
              <Controller
                name="destinationAccountId"
                control={form.control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Cuenta destino</InputLabel>
                    <Select {...field} label="Cuenta destino">
                      <MenuItem value="">Sin cuenta destino</MenuItem>
                      {activeAccounts.map((account) => (
                        <MenuItem key={account.id} value={account.id}>
                          {account.accountNumber} - {account.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
              <Controller
                name="type"
                control={form.control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Tipo</InputLabel>
                    <Select {...field} label="Tipo">
                      {Object.values(TransactionType).map((item) => (
                        <MenuItem key={item} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
              <Controller
                name="amount"
                control={form.control}
                render={({ field, fieldState }) => (
                  <TextField {...field} label="Monto" type="number" error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                )}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="contained" disabled={mutations.createTransaction.isPending}>
              Guardar
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Stack>
  );
}
