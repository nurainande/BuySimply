import { Test, TestingModule } from '@nestjs/testing';
import { LoansService } from './loans.service';
import { Role } from '../common/decorators/roles.decorator';

describe('LoansService', () => {
    let service: LoansService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [LoansService],
        }).compile();

        service = module.get<LoansService>(LoansService);
    });

    describe('filterLoanData', () => {
        it('should hide totalLoan for staff role', () => {
            const allLoans = service.getAllLoans(Role.STAFF);

            allLoans.loans.forEach((loan) => {
                expect(loan.applicant).not.toHaveProperty('totalLoan');
            });
        });

        it('should show totalLoan for admin role', () => {
            const allLoans = service.getAllLoans(Role.ADMIN);

            allLoans.loans.forEach((loan) => {
                expect(loan.applicant).toHaveProperty('totalLoan');
            });
        });
    });

    describe('deleteLoan', () => {
        it('should remove a loan from the in-memory store', () => {
            // Grab an existing ID from our sample data
            const initialCount = service.getAllLoans(Role.ADMIN).loans.length;
            const loanIdToDelete = '740510';

            service.deleteLoan(loanIdToDelete);

            const newCount = service.getAllLoans(Role.ADMIN).loans.length;
            expect(newCount).toBe(initialCount - 1);
        });
    });
});
