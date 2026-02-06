import { Role } from '../../common/decorators/roles.decorator';

export interface Staff {
    id: string;
    email: string;
    password: string;
    name: string;
    role: Role;
}

export interface JwtPayload {
    id: string;
    email: string;
    role: Role;
}

export interface LoginResponse {
    access_token: string;
    user: {
        id: string;
        email: string;
        name: string;
        role: Role;
    };
}

export interface LogoutResponse {
    message: string;
}
