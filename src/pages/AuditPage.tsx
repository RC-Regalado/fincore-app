import SearchIcon from '@mui/icons-material/Search';
import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { ErrorAlert } from '../components/ErrorAlert';
import { StatusChip } from '../components/StatusChip';
import { useTransactionAudit } from '../hooks/useTransactions';
import { formatDate } from '../utils/format';

export function AuditPage() {
  const [input, setInput] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const { data, error, isFetching } = useTransactionAudit(transactionId);
  const rows = data ?? [];

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Auditoria</Typography>
      <Paper sx={{ p: 2 }}>
        <Stack
          component="form"
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          onSubmit={(event) => {
            event.preventDefault();
            setTransactionId(input.trim());
          }}
        >
          <TextField label="Transaction ID" value={input} onChange={(event) => setInput(event.target.value)} fullWidth />
          <Button startIcon={<SearchIcon />} type="submit" variant="contained" disabled={!input.trim() || isFetching}>
            Consultar
          </Button>
        </Stack>
      </Paper>

      <ErrorAlert error={error} />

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
            {rows.map((log) => (
              <TableRow key={log.id}>
                <TableCell>{log.user ?? '-'}</TableCell>
                <TableCell>
                  <StatusChip value={log.previousStatus} />
                </TableCell>
                <TableCell>
                  <StatusChip value={log.newStatus} />
                </TableCell>
                <TableCell>{formatDate(log.timestamp)}</TableCell>
              </TableRow>
            ))}
            {transactionId && !isFetching && rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4}>No hay registros de auditoria.</TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
