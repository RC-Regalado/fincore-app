import { transactionsApi } from '../api/client';
import type {
  ChangeTransactionStatusRequest,
  CreateTransactionRequest,
  TransactionStatus,
  TransactionType,
} from '../api/generated';
import type { PageParams } from '../types/pagination';

export type TransactionFilters = PageParams & {
  status?: TransactionStatus;
  type?: TransactionType;
  fromDate?: string;
  toDate?: string;
};

export async function listTransactions(filters: TransactionFilters) {
  const response = await transactionsApi.apiTransactionsGet(
    filters.page,
    filters.pageSize,
    filters.status,
    filters.type,
    filters.fromDate,
    filters.toDate,
  );
  return response.data;
}

export async function createTransaction(input: CreateTransactionRequest) {
  const response = await transactionsApi.apiTransactionsPost(input);
  return response.data;
}

export async function getTransaction(id: string) {
  const response = await transactionsApi.apiTransactionsIdGet(id);
  return response.data;
}

export async function completeTransaction(id: string, input: ChangeTransactionStatusRequest) {
  const response = await transactionsApi.apiTransactionsIdCompletePatch(id, input);
  return response.data;
}

export async function rejectTransaction(id: string, input: ChangeTransactionStatusRequest) {
  const response = await transactionsApi.apiTransactionsIdRejectPatch(id, input);
  return response.data;
}

export async function getTransactionAudit(id: string) {
  const response = await transactionsApi.apiTransactionsIdAuditGet(id);
  return response.data;
}
