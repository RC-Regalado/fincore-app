import { Alert } from '@mui/material';
import { getFriendlyErrorMessage } from '../utils/errors';

export function ErrorAlert({ error }: { error: unknown }) {
  if (!error) {
    return null;
  }

  return <Alert severity="error">{getFriendlyErrorMessage(error)}</Alert>;
}
