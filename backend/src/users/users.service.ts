// backend/src/users/users.service.ts
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'member' | 'viewer';
  tenantId: string;
}

@Injectable()
export class UsersService {
  // Data user disimpan di sini (in-memory)
  private users: User[] = [
    { id: 1, name: 'Angga Admin', email: 'admin@demo.com',
      password: bcrypt.hashSync('admin123', 10),
      role: 'admin', tenantId: 'tenant-1' },
    { id: 2, name: 'James Member', email: 'member@demo.com',
      password: bcrypt.hashSync('member123', 10),
      role: 'member', tenantId: 'tenant-1' },
    { id: 3, name: 'Reza Viewer', email: 'viewer@demo.com',
      password: bcrypt.hashSync('viewer123', 10),
      role: 'viewer', tenantId: 'tenant-1' },
  ];

  findByEmail(email: string): User | undefined {
    return this.users.find(u => u.email === email);
  }

  findById(id: number): User | undefined {
    return this.users.find(u => u.id === id);
  }

  findByTenant(tenantId: string): Omit<User, 'password'>[] {
    return this.users
      .filter(u => u.tenantId === tenantId)
      .map(({ password, ...rest }) => rest);
  }

  addUser(data: Partial<User>): Omit<User, 'password'> {
  const newUser: User = {
    id: this.users.length + 1,
    name: data.name || 'New User',
    email: data.email || `user${this.users.length + 1}@demo.com`,
    password: bcrypt.hashSync('default123', 10),
    role: (data.role as any) || 'viewer',
    tenantId: 'tenant-1',
  };
  this.users.push(newUser);
  const { password, ...rest } = newUser;
  return rest;
}

updateUser(id: number, data: Partial<User>): Omit<User, 'password'> | null {
  const user = this.users.find(u => u.id === id);
  if (!user) return null;
  if (data.name) user.name = data.name;
  if (data.role) user.role = data.role as any;
  const { password, ...rest } = user;
  return rest;
}

deleteUser(id: number): boolean {
  const index = this.users.findIndex(u => u.id === id);
  if (index === -1) return false;
  this.users.splice(index, 1);
  return true;
}
}