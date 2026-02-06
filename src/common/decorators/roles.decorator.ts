import { SetMetadata } from '@nestjs/common';

export enum Role {
  STAFF = 'staff',
  ADMIN = 'admin',
  SUPER_ADMIN = 'superAdmin',
}

export const ROLES_KEY = 'roles';

export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
