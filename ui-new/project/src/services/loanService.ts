const API_URL = "http://localhost:8081/api";

export interface LoanResult {

    salary: number;

    ratio: number;

    debtRatio: number;

    maxMonthly: number;

    annualRate: number;

    loanAmount: number;

    totalPaid: number;

    interest: number;

    type: string;

    minMonths: number;

    maxMonths: number;

    maxLoan: number;

    minRate: number;

    maxRate: number;

    riskLevel: string;

    financialCapacity: string;

    recommended: boolean;

    error?: string;
}

// =========================
// INTERFACE DEMANDE CREDIT
// =========================

export interface LoanRequest {

    id: number;

    clientName: string;

    salary: number;

    loanAmount: number;

    months: number;

    type: string;

    annualRate: number;

    maxMonthly: number;

    interest: number;

    totalPaid: number;

    debtRatio: number;

    riskLevel: string;

    financialCapacity: string;

    status: string;
}

// =========================
// SIMULATION CREDIT
// =========================

export async function simulateLoan(

    salary: number,

    months: number,

    type: string,

    rate: number

): Promise<LoanResult> {

    const response = await fetch(

        `${API_URL}/loan/simulate?salary=${salary}&months=${months}&type=${type}&rate=${rate}`

    );

    if (!response.ok) {

        throw new Error("Erreur simulation crédit");
    }

    return response.json();
}

// =========================
// DEMANDE CREDIT
// =========================

export async function submitLoanRequest(data: {
    clientName: any;
    salary: number;
    loanAmount: any;
    months: any;
    type: any
}) {

    const response = await fetch(

        `${API_URL}/loan-requests`,

        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify(data),
        }
    );

    if (!response.ok) {

        throw new Error("Erreur demande crédit");
    }

    return response.json();
}

// =========================
// RECUPERER DEMANDES
// =========================

export async function getLoanRequests(): Promise<LoanRequest[]> {

    const response = await fetch(

        `${API_URL}/loan-requests`
    );

    if (!response.ok) {

        throw new Error("Erreur récupération demandes");
    }

    return response.json();
}