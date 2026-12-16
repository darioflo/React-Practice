export interface User {
  id: number;
  name: string;
  email: string;
  activo: boolean;
}

export interface UserFormProps {
  onAddUser: (user: NewUser) => boolean;
  existEmail: boolean;
  clearEmailError: () => void;
}

export interface UserListProps {
  users: User[];
  deleteUser: (id: number) => void;
  toggleUser: (id: number) => void;
}

export interface UserFiltersProps {
  filterByAll: () => void;
  filterByActive: () => void;
  filterByInactive: () => void;
  filter: string;
}

export interface UserStatsProps {
  all: number;
  active: number;
  inactive: number;
}

export type NewUser = Omit<User, 'id' | 'activo'>;
export type UserFilter = 'all' | 'active' | 'inactive';
