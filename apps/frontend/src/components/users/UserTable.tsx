import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import Switch from '@mui/material/Switch';
import EditIcon from '@mui/icons-material/Edit';
import dayjs from 'dayjs';
import { User } from '@/types';
import { t } from '@/i18n/es';

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onToggleActive: (user: User) => void;
}

export const UserTable = ({ users, onEdit, onToggleActive }: Props) => (
  <Paper>
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>{t.users.fields.name}</TableCell>
            <TableCell>{t.users.fields.email}</TableCell>
            <TableCell>{t.users.fields.role}</TableCell>
            <TableCell>{t.users.fields.status}</TableCell>
            <TableCell>{t.users.fields.creationAt}</TableCell>
            <TableCell align="center">{t.common.actions}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.length === 0 && (
            <TableRow><TableCell colSpan={6} align="center">{t.common.noData}</TableCell></TableRow>
          )}
          {users.map((user) => (
            <TableRow key={user._id} hover>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Chip
                  label={user.role}
                  size="small"
                  color={user.role === 'ADMIN' ? 'primary' : 'default'}
                  variant="outlined"
                />
              </TableCell>
              <TableCell>
                <Tooltip title={t.users.toggleActive}>
                  <Switch
                    size="small"
                    checked={user.active}
                    onChange={() => onToggleActive(user)}
                    color="success"
                  />
                </Tooltip>
              </TableCell>
              <TableCell>{dayjs(user.creationAt).format('DD/MM/YYYY')}</TableCell>
              <TableCell align="center">
                <Tooltip title={t.common.edit}>
                  <IconButton size="small" onClick={() => onEdit(user)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </Paper>
);
