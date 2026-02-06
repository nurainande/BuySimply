import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { Role } from '../common/decorators/roles.decorator';

describe('AuthService', () => {
    let service: AuthService;
    let jwtService: JwtService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AuthService,
                {
                    provide: JwtService,
                    useValue: {
                        signAsync: jest.fn().mockResolvedValue('mock_token'),
                    },
                },
            ],
        }).compile();

        service = module.get<AuthService>(AuthService);
        jwtService = module.get<JwtService>(JwtService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('login', () => {
        it('should return an access token for valid credentials', async () => {
            // Edwin John is a superAdmin in our static data
            const result = await service.login({
                email: 'edwinjohn@example.com',
                password: '12345Pass',
            });

            expect(result).toHaveProperty('access_token', 'mock_token');
            expect(result.user.role).toBe(Role.SUPER_ADMIN);
        });

        it('should throw UnauthorizedException for invalid password', async () => {
            await expect(
                service.login({
                    email: 'edwinjohn@example.com',
                    password: 'wrong_password',
                }),
            ).rejects.toThrow(UnauthorizedException);
        });

        it('should throw UnauthorizedException for non-existent user', async () => {
            await expect(
                service.login({
                    email: 'ghost@example.com',
                    password: 'password',
                }),
            ).rejects.toThrow(UnauthorizedException);
        });
    });
});
