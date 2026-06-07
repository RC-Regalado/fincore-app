import { authApi } from '../../api/client';
import { saveSession } from './session';

export type LoginInput = {
  accountNumber: string;
  password: string;
};

export async function login(input: LoginInput) {
  const response = await authApi.apiAuthTestTokenPost({
    accountNumber: input.accountNumber,
    password: input.password,
  });
  return saveSession(response.data, input.accountNumber);
}
