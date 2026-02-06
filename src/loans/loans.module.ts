import { Module } from '@nestjs/common';
import { LoansController, LoanController } from './loans.controller';
import { LoansService } from './loans.service';

@Module({
    controllers: [LoansController, LoanController],
    providers: [LoansService],
    exports: [LoansService],
})
export class LoansModule { }
