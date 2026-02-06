import { Controller, Get, Delete, Param, Query } from '@nestjs/common';
import { LoansService } from './loans.service';
import { GetLoansQueryDto } from './dto/get-loans-query.dto';
import type { LoansResponse, DeleteLoanResponse } from './interfaces/loan.interface';
import { Roles, Role } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { JwtPayload } from '../auth/interfaces/auth.interface';

@Controller('loans')
export class LoansController {
    constructor(private readonly loansService: LoansService) { }

    @Get()
    getAllLoans(
        @CurrentUser() user: JwtPayload,
        @Query() query: GetLoansQueryDto,
    ): LoansResponse {
        return this.loansService.getAllLoans(user.role, query.status);
    }

    @Get('expired')
    getExpiredLoans(@CurrentUser() user: JwtPayload): LoansResponse {
        return this.loansService.getExpiredLoans(user.role);
    }

    @Get(':userEmail/get')
    getLoansByUserEmail(
        @CurrentUser() user: JwtPayload,
        @Param('userEmail') userEmail: string,
    ): LoansResponse {
        return this.loansService.getLoansByUserEmail(user.role, userEmail);
    }
}

@Controller('loan')
export class LoanController {
    constructor(private readonly loansService: LoansService) { }

    @Delete(':loanId/delete')
    @Roles(Role.SUPER_ADMIN)
    deleteLoan(@Param('loanId') loanId: string): DeleteLoanResponse {
        return this.loansService.deleteLoan(loanId);
    }
}
