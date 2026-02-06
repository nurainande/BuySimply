import { Injectable, NotFoundException } from '@nestjs/common';
import { Role } from '../common/decorators/roles.decorator';
import type {
    Loan,
    LoanStatus,
    LoanForStaff,
    LoansResponse,
    DeleteLoanResponse,
} from './interfaces/loan.interface';
import loansData from '../data/loans.json';

@Injectable()
export class LoansService {

    private loans: Loan[] = Array.isArray(loansData)
        ? JSON.parse(JSON.stringify(loansData))
        : [];


    private filterLoanData(loan: Loan, role: Role): Loan | LoanForStaff {
        if (role === Role.STAFF) {
            const { totalLoan, ...publicApplicantData } = loan.applicant;
            return {
                ...loan,
                applicant: publicApplicantData,
            };
        }
        return loan;
    }

    getAllLoans(role: Role, status?: LoanStatus): LoansResponse {
        const filteredByStatus = status
            ? this.loans.filter(l => l.status === status)
            : this.loans;

        return {
            loans: filteredByStatus.map(l => this.filterLoanData(l, role)),
        };
    }

    getLoansByUserEmail(role: Role, email: string): LoansResponse {
        const userLoans = this.loans.filter(
            l => l.applicant.email.toLowerCase() === email.toLowerCase()
        );

        return {
            loans: userLoans.map(l => this.filterLoanData(l, role)),
        };
    }

    getExpiredLoans(role: Role): LoansResponse {
        const now = new Date();
        const expired = this.loans.filter(l => new Date(l.maturityDate) < now);

        return {
            loans: expired.map(l => this.filterLoanData(l, role)),
        };
    }

    
    deleteLoan(loanId: string): DeleteLoanResponse {
        const index = this.loans.findIndex(l => l.id === loanId);

        if (index === -1) {
            throw new NotFoundException(`Resource Error: Loan with id ${loanId} not found`);
        }

        const [deleted] = this.loans.splice(index, 1);

        return {
            message: 'Resource successfully removed',
            deletedLoanId: deleted.id,
        };
    }
}
