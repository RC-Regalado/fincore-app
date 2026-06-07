import { AxiosError } from 'axios';

type ApiErrorBody = {
  error?: string | null;
  errors?: string[] | null;
  title?: string | null;
  detail?: string | null;
};

const statusMessages: Record<number, string> = {
  400: 'La solicitud contiene datos invalidos.',
  401: 'Tu sesion ha expirado.',
  404: 'No se encontro el recurso solicitado.',
  409: 'La operacion no puede realizarse.',
  500: 'Ha ocurrido un error inesperado.',
};

export function getFriendlyErrorMessage(error: unknown): string {
  if (!(error instanceof AxiosError)) {
    return 'Ha ocurrido un error inesperado.';
  }

  const status = error.response?.status;
  const body = error.response?.data as ApiErrorBody | undefined;

  if (body?.errors?.length) {
    return body.errors.join(' ');
  }

  if (body?.error) {
    return body.error;
  }

  if (status && statusMessages[status]) {
    return statusMessages[status];
  }

  return body?.title ?? body?.detail ?? 'Ha ocurrido un error inesperado.';
}
