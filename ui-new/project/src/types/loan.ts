export interface LoanRequest {
    id?: number;
    clientName: string;
    salary: number;
    loanAmount: number;
    months: number;
    type: string;
    status?: string;
    createdAt?: string;
}