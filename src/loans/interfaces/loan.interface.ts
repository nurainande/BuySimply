import { Role } from '../../common/decorators/roles.decorator';

export interface Applicant {
    email: string;
    name: string;
    totalLoan: number;
}

export interface ApplicantWithoutTotalLoan {
    email: string;
    name: string;
}

export type LoanStatus = 'pending' | 'active';

export interface Loan {
    id: string;
    applicant: Applicant;
    amount: number;
    status: LoanStatus;
    maturityDate: string;
    createdAt: string;
}

export interface LoanForStaff {
    id: string;
    applicant: ApplicantWithoutTotalLoan;
    amount: number;
    status: LoanStatus;
    maturityDate: string;
    createdAt: string;
}

export interface LoansResponse {
    loans: (Loan | LoanForStaff)[];
}

export interface DeleteLoanResponse {
    message: string;
    deletedLoanId: string;
}
