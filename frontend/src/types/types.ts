export interface PasswordInputProps extends React.ComponentPropsWithoutRef<"div"> {
  setPassword(value: string): void;
  placeholder: string;
  isDisabled?: boolean;
}

type Permissions = {
  canAddAndRemoveAccounts: boolean;
  canChangeRoles: boolean;
  canEditSchedules: boolean;
  canCreateSchdedules: boolean;
  canEditTheirSchedule: boolean;
}

export type User = {
  _id: string,
  role: 'superadmin' | 'admin' | 'user',
  username: string,
  email: string,
  permissions: Permissions,
  title: string;
  department: string;
  account: string;
  status: 'active' | 'inactive' | 'onleave';
  joinDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type UserResponse = Omit<EmployeeResponse, 'users'> & {
  token?: string;
  user?: User
};

export type Employee = {
  _id: string;
  username: string;
  role: string;
}

export type EmployeeResponse = {
  msg: string;
  success: boolean;
  users: Employee[];
}

export interface AuthProps {
  type?: 'register' | 'login';
}

export type LogInInfoState = {
  email: string;
  password: string;
  isChecking: boolean;
}

export type RegisterInfoState = {
  email: string;
  newPassword: string;
  confirmPassword: string;
  tempPassword: string;
  isChecking: boolean;
  isCorrectTempPassword: boolean;
}

export type totalEmployeesResponse = Omit<EmployeeResponse, 'users'> & {
  totalEmployees: number;
  employees: User[];
  pages: number;
}

export interface EmployeesDataTableProps {
  targetEmployees: number;
  employees: User[];
}

export type CreatedUserResponse = Omit<EmployeeResponse, 'users'> & {
  user: User;
  password: string;
}

export type MessageDataType = {
  message: string;
  isMessage: boolean;
  isError: boolean;
}

export interface MessageContextType {
  messageData: MessageDataType;
  setMessageData: React.Dispatch<React.SetStateAction<MessageDataType>>;
}

export interface ModalContextType {
  isModal: boolean;
  setIsModal: React.Dispatch<React.SetStateAction<boolean>>;
}