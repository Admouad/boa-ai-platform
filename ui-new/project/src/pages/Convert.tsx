import { useEffect, useState } from "react";
import { convertCurrency, getRate } from "../services/currencyService";
import { ArrowRightLeft } from "lucide-react";
import CurrencySelect from "../components/CurrencySelect";

interface Currency {
    code: string;
    symbol: string;
    flag: string;
}

export default function Convert() {
    const [amount, setAmount] = useState("");
    const [from, setFrom] = useState("MAD");
    const [to, setTo] = useState("EUR");
    const [result, setResult] = useState(0);
    const [rate, setRate] = useState(0);
    const [currencies, setCurrencies] = useState<Currency[]>([]);
    const [loading, setLoading] = useState(false);

    const symbols: Record<string, string> = {
        EUR: "€",
        USD: "$",
        MAD: "د.م",
        GBP: "£",
        JPY: "¥",
        CAD: "$",
        CHF: "CHF",
        CNY: "¥",
        INR: "₹",
        AED: "د.إ",
    };

    // 🌍 FLAG
    const getFlag = (code: string) => {
        if (code === "EUR") return "https://flagcdn.com/eu.svg";
        return `https://flagcdn.com/w40/${code.slice(0, 2).toLowerCase()}.png`;
    };

    // 🌍 LOAD CURRENCIES
    const loadCurrencies = async () => {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        const data = await res.json();

        const list = Object.keys(data.rates).map((code) => ({
            code,
            symbol: symbols[code] || code,
            flag: getFlag(code),
        }));

        setCurrencies(list);
    };

    // 🔁 CONVERT
    const loadData = async () => {
        if (!amount || Number(amount) === 0) {
            setResult(0);
            return;
        }

        setLoading(true);

        const data = await convertCurrency(Number(amount), from, to);
        const r = await getRate(from, to);

        setResult(data.result || 0);
        setRate(r);

        setLoading(false);
    };

    useEffect(() => {
        loadCurrencies();
    }, []);

    useEffect(() => {
        loadData();
    }, [amount, from, to]);

    const swap = () => {
        setFrom(to);
        setTo(from);
    };

    return (
        <div className="min-h-full flex items-center justify-center p-6 bg-gradient-to-br from-[#0B3D91]/10 via-[#35B8C6]/10 to-white">

            <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-xl">

                <h2 className="text-2xl font-bold text-[#0B3D91] mb-6">
                    💱 Conversion de devises
                </h2>

                {/* INPUT */}
                <input
                    type="number"
                    placeholder="Entrez un montant"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-4 mb-6 rounded-xl border focus:ring-2 focus:ring-[#0B3D91]"
                />

                {/* SELECTS */}
                <div className="grid grid-cols-3 gap-3 mb-6 items-center">

                    <CurrencySelect
                        value={from}
                        onChange={setFrom}
                        currencies={currencies}
                    />

                    <button
                        onClick={swap}
                        className="bg-gradient-to-r from-[#0B3D91] to-[#35B8C6] text-white p-3 rounded-xl"
                    >
                        <ArrowRightLeft />
                    </button>

                    <CurrencySelect
                        value={to}
                        onChange={setTo}
                        currencies={currencies}
                    />

                </div>

                {/* RESULT */}
                <div className="bg-gray-100 rounded-2xl p-6 text-center">

                    {loading ? (
                        <p>Chargement...</p>
                    ) : (
                        <>
                            <h3 className="text-4xl font-bold text-[#0B3D91]">
                                {result.toFixed(2)} {symbols[to] || to}
                            </h3>

                            <p className="text-gray-500 mt-2">
                                1 {from} = {rate.toFixed(4)} {to}
                            </p>
                        </>
                    )}

                </div>

            </div>
        </div>
    );
}