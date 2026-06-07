import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ChangeTransactionStatusRequest, CreateTransactionRequest } from '../api/generated';
import {
  completeTransaction,
  createTransaction,
  getTransaction,
  getTransactionAudit,
  listTransactions,
  rejectTransaction,
  type TransactionFilters,
} from '../services/transactionsService';

export const transactionsKeys = {
  all: ['transactions'] as const,
  list: (filters: TransactionFilters) => [...transactionsKeys.all, filters] as const,
  detail: (id: string) => [...transactionsKeys.all, 'detail', id] as const,
  audit: (id: string) => [...transactionsKeys.all, 'audit', id] as const,
};

export function useTransactions(filters: TransactionFilters) {
  return useQuery({
    queryKey: transactionsKeys.list(filters),
    queryFn: () => listTransactions(filters),
  });
}

export function useTransaction(id?: string) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: transactionsKeys.detail(id ?? ''),
    queryFn: () => getTransaction(id!),
  });
}

export function useTransactionAudit(id?: string) {
  return useQuery({
    enabled: Boolean(id),
    queryKey: transactionsKeys.audit(id ?? ''),
    queryFn: () => getTransactionAudit(id!),
  });
}

export function useTransactionMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: transactionsKeys.all });

  return {
    createTransaction: useMutation({
      mutationFn: (input: CreateTransactionRequest) => createTransaction(input),
      onSuccess: invalidate,
    }),
    completeTransaction: useMutation({
      mutationFn: ({ id, input }: { id: string; input: ChangeTransactionStatusRequest }) => completeTransaction(id, input),
      onSuccess: invalidate,
    }),
    rejectTransaction: useMutation({
      mutationFn: ({ id, input }: { id: string; input: ChangeTransactionStatusRequest }) => rejectTransaction(id, input),
      onSuccess: invalidate,
    }),
  };
}
