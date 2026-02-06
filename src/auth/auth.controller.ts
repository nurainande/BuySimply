import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus,
    Headers,
    UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import type { LoginResponse, LogoutResponse } from './interfaces/auth.interface';
import { Public } from '../common/decorators/public.decorator';

@Controller()
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() loginDto: LoginDto): Promise<LoginResponse> {
        return this.authService.login(loginDto);
    }

    @Post('logout')
    @HttpCode(HttpStatus.OK)
    logout(@Headers('authorization') authHeader: string): LogoutResponse {
        if (!authHeader) {
            throw new UnauthorizedException('No authorization header provided');
        }

        const [type, token] = authHeader.split(' ');
        if (type !== 'Bearer' || !token) {
            throw new UnauthorizedException('Invalid authorization header format');
        }

        return this.authService.logout(token);
    }
}
