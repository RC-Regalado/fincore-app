import { authApi } from '../../api/client';
import { saveSession } from './session';

export type LoginInput = {
  userName: string;
  password: string;
};

export async function login(input: LoginInput) {
  const response = await authApi.apiAuthTestTokenPost({ userName: input.userName });
  return saveSession(response.data, input.userName);
}
