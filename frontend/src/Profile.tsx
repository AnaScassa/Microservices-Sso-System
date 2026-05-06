import api from './api';
import type { UserData } from './types';

export const getUserData = async () => {
  try {
    const { data } = await api.get<UserData>('/user/me/');
    return data;
  } catch (error) {
    console.error("Erro ao buscar dados do usuário");
    throw error;
  }
};
