import { useEffect } from 'react';
import { useUserStore } from '@/store/userStore';

/** Hook que carga usuarios al montar el componente. */
export const useUsers = () => {
  const { users, total, loading, error, fetchUsers, createUser, updateUser, toggleActive } =
    useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, total, loading, error, fetchUsers, createUser, updateUser, toggleActive };
};
