import { accountsApi } from '../api/client';
import type { CreateAccountRequest, UpdateAccountRequest } from '../api/generated';
import type { PageParams } from '../types/pagination';

export type AccountFilters = PageParams & {
  search?: string;
};

export async function listAccounts(filters: AccountFilters) {
  const response = await accountsApi.apiAccountsGet(filters.page, filters.pageSize, filters.search || undefined);
  return response.data;
}

export async function getAccount(id: string) {
  const response = await accountsApi.apiAccountsIdGet(id);
  return response.data;
}

export async function createAccount(input: CreateAccountRequest) {
  const response = await accountsApi.apiAccountsPost(input);
  return response.data;
}

export async function updateAccount(id: string, input: UpdateAccountRequest) {
  const response = await accountsApi.apiAccountsIdPut(id, input);
  return response.data;
}

export async function deactivateAccount(id: string) {
  const response = await accountsApi.apiAccountsIdDeactivatePatch(id);
  return response.data;
}
