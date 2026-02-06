import { IsOptional, IsIn } from 'class-validator';

export class GetLoansQueryDto {
    @IsOptional()
    @IsIn(['pending', 'active'], {
        message: 'Status must be either "pending" or "active"',
    })
    status?: 'pending' | 'active';
}
