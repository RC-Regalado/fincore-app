import { Chip } from '@mui/material';

export function StatusChip({ value }: { value?: string | null }) {
  const color = value === 'Active' || value === 'Completed' ? 'success' : value === 'Pending' ? 'warning' : 'default';
  return <Chip label={value ?? '-'} color={color} size="small" variant="outlined" />;
}
