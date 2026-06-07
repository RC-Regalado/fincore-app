import { Card, CardContent, Grid, Skeleton, Stack, Typography } from '@mui/material';
import { ErrorAlert } from '../components/ErrorAlert';
import { useDashboard } from '../hooks/useDashboard';

const cards = [
  ['Cuentas activas', 'activeAccounts'],
  ['Cuentas inactivas', 'inactiveAccounts'],
  ['Transacciones pendientes', 'pendingTransactions'],
  ['Transacciones completadas', 'completedTransactions'],
] as const;

export function DashboardPage() {
  const { data, isLoading, error } = useDashboard();

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Dashboard</Typography>
      <ErrorAlert error={error} />
      <Grid container spacing={2}>
        {cards.map(([label, key]) => (
          <Grid key={key} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" variant="body2">
                  {label}
                </Typography>
                <Typography variant="h4" sx={{ mt: 1 }}>
                  {isLoading ? <Skeleton width={80} /> : data?.[key] ?? 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
