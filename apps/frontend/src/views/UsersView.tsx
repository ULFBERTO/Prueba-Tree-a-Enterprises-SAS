import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { useSnackbar } from 'notistack';
import { useUsers } from '@/hooks/useUsers';
import { UserTable } from '@/components/users/UserTable';
import { UserForm } from '@/components/users/UserForm';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { User, UserFormData } from '@/types';
import { t } from '@/i18n/es';

export const UsersView = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { users, loading, createUser, updateUser, toggleActive } = useUsers();

  const [formOpen, setFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedUser(null);
    setFormOpen(true);
  };

  const handleFormSubmit = async (data: UserFormData) => {
    try {
      if (selectedUser) {
        await updateUser(selectedUser._id, { name: data.name, role: data.role });
        enqueueSnackbar(t.users.updateSuccess, { variant: 'success' });
      } else {
        await createUser(data);
        enqueueSnackbar(t.users.createSuccess, { variant: 'success' });
      }
    } catch {
      enqueueSnackbar(t.common.error, { variant: 'error' });
    }
  };

  const handleToggle = async (user: User) => {
    try {
      await toggleActive(user._id);
      enqueueSnackbar(t.users.toggleSuccess, { variant: 'success' });
    } catch {
      enqueueSnackbar(t.common.error, { variant: 'error' });
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">{t.users.title}</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreate}>
          {t.users.newUser}
        </Button>
      </Box>

      {loading ? <LoadingSpinner /> : (
        <UserTable users={users} onEdit={handleEdit} onToggleActive={handleToggle} />
      )}

      <UserForm
        open={formOpen}
        user={selectedUser}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </Box>
  );
};
