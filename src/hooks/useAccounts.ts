import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreateAccountRequest, UpdateAccountRequest } from '../api/generated';
import { createAccount, deactivateAccount, listAccounts, updateAccount, type AccountFilters } from '../services/accountsService';

export const accountsKeys = {
  all: ['accounts'] as const,
  list: (filters: AccountFilters) => [...accountsKeys.all, filters] as const,
};

export function useAccounts(filters: AccountFilters) {
  return useQuery({
    queryKey: accountsKeys.list(filters),
    queryFn: () => listAccounts(filters),
  });
}

export function useAccountMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: accountsKeys.all });

  return {
    createAccount: useMutation({
      mutationFn: (input: CreateAccountRequest) => createAccount(input),
      onSuccess: invalidate,
    }),
    updateAccount: useMutation({
      mutationFn: ({ id, input }: { id: string; input: UpdateAccountRequest }) => updateAccount(id, input),
      onSuccess: invalidate,
    }),
    deactivateAccount: useMutation({
      mutationFn: (id: string) => deactivateAccount(id),
      onSuccess: invalidate,
    }),
  };
}
