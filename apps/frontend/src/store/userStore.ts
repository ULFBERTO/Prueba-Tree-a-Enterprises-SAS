import { create } from 'zustand';
import { User, UserFormData } from '@/types';
import {
  getUsersApi,
  createUserApi,
  updateUserApi,
  toggleUserActiveApi,
} from '@/api/users.api';

interface UserState {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
  offset: number;
  limit: number;
  fetchUsers: (params?: { offset?: number; limit?: number; active?: boolean }) => Promise<void>;
  createUser: (form: UserFormData) => Promise<void>;
  updateUser: (id: string, form: Partial<UserFormData>) => Promise<void>;
  toggleActive: (id: string) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  offset: 0,
  limit: 10,

  fetchUsers: async (params) => {
    set({ loading: true, error: null });
    try {
      const { offset, limit } = get();
      const result = await getUsersApi(params ?? { offset, limit });
      set({ users: result.data, total: result.total, loading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al cargar usuarios';
      set({ error: message, loading: false });
    }
  },

  createUser: async (form) => {
    await createUserApi(form);
    await get().fetchUsers();
  },

  updateUser: async (id, form) => {
    await updateUserApi(id, form);
    await get().fetchUsers();
  },

  toggleActive: async (id) => {
    await toggleUserActiveApi(id);
    await get().fetchUsers();
  },
}));
