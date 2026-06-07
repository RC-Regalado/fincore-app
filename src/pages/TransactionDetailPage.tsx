import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import {
  Button,
  Card,
  CardContent,
  Divider,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TransactionStatus } from '../api/generated';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { ErrorAlert } from '../components/ErrorAlert';
import { StatusChip } from '../components/StatusChip';
import { useAuth } from '../features/auth/AuthProvider';
import { useTransaction, useTransactionMutations } from '../hooks/useTransactions';
import { formatCurrency, formatDate } from '../utils/format';

type Action = 'complete' | 'reject';

export function TransactionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { session } = useAuth();
  const { data, isLoading, error } = useTransaction(id);
  const mutations = useTransactionMutations();
  const [action, setAction] = useState<Action | null>(null);
  const canChangeStatus = data?.status === TransactionStatus.Pending;

  const confirmAction = () => {
    if (!id || !action) {
      return;
    }

    const input = { user: session?.accountNumber };
    const options = { onSuccess: () => setAction(null) };
    if (action === 'complete') {
      mutations.completeTransaction.mutate({ id, input }, options);
    } else {
      mutations.rejectTransaction.mutate({ id, input }, options);
    }
  };

  const auditLogs = data?.auditLogs ?? [];
  const mutationError = mutations.completeTransaction.error ?? mutations.rejectTransaction.error;

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/transactions')}>
          Volver
        </Button>
        {canChangeStatus ? (
          <Stack direction="row" spacing={1}>
            <Button startIcon={<CheckCircleIcon />} variant="contained" onClick={() => setAction('complete')}>
              Completar
            </Button>
            <Button startIcon={<CancelIcon />} variant="outlined" color="error" onClick={() => setAction('reject')}>
              Rechazar
            </Button>
          </Stack>
        ) : null}
      </Stack>

      <ErrorAlert error={error} />
      <ErrorAlert error={mutationError} />

      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h4">Detalle de transaccion</Typography>
            <Divider />
            {isLoading ? (
              <Skeleton height={180} />
            ) : (
              <Stack
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                  gap: 2,
                }}
              >
                <Info label="Cuenta origen" value={data?.sourceAccountNumber ?? '-'} />
                <Info label="Cuenta destino" value={data?.destinationAccountNumber ?? '-'} />
                <Info label="Tipo" value={data?.type ?? '-'} />
                <Info label="Monto" value={formatCurrency(data?.amount)} />
                <Info label="Estado" value={<StatusChip value={data?.status} />} />
                <Info label="Creada" value={formatDate(data?.createdAt)} />
                <Info label="Actualizada" value={formatDate(data?.updatedAt)} />
                <Info label="Completada" value={formatDate(data?.completedAt)} />
              </Stack>
            )}
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="h5">Historial de auditoria</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Usuario</TableCell>
              <TableCell>Estado anterior</TableCell>
              <TableCell>Estado nuevo</TableCell>
              <TableCell>Fecha</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {auditLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>{log.user ?? '-'}</TableCell>
                <TableCell>{log.previousStatus ?? '-'}</TableCell>
                <TableCell>{log.newStatus ?? '-'}</TableCell>
                <TableCell>{formatDate(log.timestamp)}</TableCell>
              </TableRow>
            ))}
            {!isLoading && auditLogs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4}>No hay registros de auditoria.</TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </TableContainer>

      <ConfirmDialog
        open={Boolean(action)}
        title={action === 'complete' ? 'Completar transaccion' : 'Rechazar transaccion'}
        message={action === 'complete' ? 'La transaccion sera completada.' : 'La transaccion sera rechazada.'}
        confirmLabel={action === 'complete' ? 'Completar' : 'Rechazar'}
        loading={mutations.completeTransaction.isPending || mutations.rejectTransaction.isPending}
        onCancel={() => setAction(null)}
        onConfirm={confirmAction}
      />
    </Stack>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <Stack spacing={0.5}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography component="div" variant="body1" fontWeight={600}>
        {value}
      </Typography>
    </Stack>
  );
}
