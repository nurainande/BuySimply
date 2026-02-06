import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import type {
    Staff,
    JwtPayload,
    LoginResponse,
    LogoutResponse,
} from './interfaces/auth.interface';
import { blacklistToken } from './token-blacklist';
import staffData from '../data/staff.json';

@Injectable()
export class AuthService {
    /**
     * initialize from a JSON file but keep the data in memory for this project.
     */
    private readonly staffs: Staff[] = Array.isArray(staffData)
        ? JSON.parse(JSON.stringify(staffData))
        : [];

    constructor(private readonly jwtService: JwtService) { }

    async login(loginDto: LoginDto): Promise<LoginResponse> {
        const { email, password } = loginDto;

        const staff = this.staffs.find(
            (s) => s.email.toLowerCase() === email.toLowerCase()
        );

        // messages for security to avoid leaking existing vs non-existing emails
        if (!staff || staff.password !== password) {
            throw new UnauthorizedException('Authentication failed: Invalid email or password');
        }

        const payload: JwtPayload = {
            id: staff.id,
            email: staff.email,
            role: staff.role,
        };

        return {
            access_token: await this.jwtService.signAsync(payload),
            user: {
                id: staff.id,
                email: staff.email,
                name: staff.name,
                role: staff.role,
            },
        };
    }

    /**
     * Stateless logout implemented via an in-memory token blacklist.
     * This is an intentional choice for the demo, avoiding a persistence layer.
     */
    logout(token: string): LogoutResponse {
        blacklistToken(token);
        return { message: 'Successfully logged out and session invalidated' };
    }

    findStaffById(id: string): Staff | undefined {
        return this.staffs.find((s) => s.id === id);
    }
}
