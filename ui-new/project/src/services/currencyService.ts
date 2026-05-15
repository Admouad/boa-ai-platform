const BACKEND_URL = "http://localhost:8081";

// ========================
// 💱 CONVERSION
// ========================

export async function convertCurrency(
    amount: number,
    from: string,
    to: string
) {
    const response = await fetch(
        `${BACKEND_URL}/api/currency/convert?amount=${amount}&from=${from}&to=${to}`
    );

    if (!response.ok) {
        throw new Error("Erreur lors de la conversion");
    }

    return await response.json();
}

// ========================
// 💱 TAUX
// ========================

export async function getRate(from: string, to: string) {
    const response = await fetch(
        `${BACKEND_URL}/api/currency/rate?from=${from}&to=${to}`
    );

    if (!response.ok) {
        throw new Error("Erreur lors de récupération du taux");
    }

    return await response.json();
}