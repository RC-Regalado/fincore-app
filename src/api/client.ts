import { AccountsApi, AuthApi, TransactionsApi } from './generated';
import { apiAxios, apiConfiguration, API_BASE_URL } from './http';

export const authApi = new AuthApi(apiConfiguration, API_BASE_URL, apiAxios);
export const accountsApi = new AccountsApi(apiConfiguration, API_BASE_URL, apiAxios);
export const transactionsApi = new TransactionsApi(apiConfiguration, API_BASE_URL, apiAxios);
