export interface User {
  id: number;
  name: string;
  email: string;
  activo: boolean;
}

export interface UserFormProps {
  onAddUser: (user: NewUser) => void;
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
}

export type NewUser = Omit<User, 'id' | 'activo'>;
