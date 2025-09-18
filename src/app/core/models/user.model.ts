export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator',
}

export interface UserCreateDto {
  email: string;
  name: string;
  password: string;
  role?: UserRole;
}

export interface UserUpdateDto {
  name?: string;
  avatar?: string;
  role?: UserRole;
  isActive?: boolean;
}
