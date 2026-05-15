import { useState, useMemo } from "react";

interface Currency {
    code: string;
    symbol: string;
    flag: string;
}

interface Props {
    value: string;
    onChange: (value: string) => void;
    currencies: Currency[];
}

export default function CurrencySelect({ value, onChange, currencies }: Props) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");

    const selected = currencies.find((c) => c.code === value);

    // 🔍 FILTRE
    const filteredCurrencies = useMemo(() => {
        return currencies.filter((c) =>
            `${c.code} ${c.symbol}`.toLowerCase().includes(search.toLowerCase())
        );
    }, [search, currencies]);

    return (
        <div className="relative w-full">

            {/* SELECT BOX */}
            <div
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border cursor-pointer hover:shadow"
            >
                <img src={selected?.flag} className="w-6 h-6 rounded-full" />
                <span className="font-medium">
          {selected?.code} {selected?.symbol}
        </span>
            </div>

            {/* DROPDOWN */}
            {open && (
                <div className="absolute top-full mt-2 w-full bg-white shadow-xl rounded-xl max-h-72 overflow-hidden z-50 border">

                    {/* 🔍 SEARCH BAR */}
                    <div className="p-2 border-b bg-gray-50">
                        <input
                            type="text"
                            placeholder="Rechercher une devise..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full p-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>

                    {/* LIST */}
                    <div className="max-h-60 overflow-y-auto">
                        {filteredCurrencies.length > 0 ? (
                            filteredCurrencies.map((c) => (
                                <div
                                    key={c.code}
                                    onClick={() => {
                                        onChange(c.code);
                                        setOpen(false);
                                        setSearch("");
                                    }}
                                    className="flex items-center gap-3 p-3 hover:bg-blue-50 cursor-pointer transition"
                                >
                                    <img src={c.flag} className="w-6 h-6 rounded-full" />
                                    <span>
                    {c.code} {c.symbol}
                  </span>
                                </div>
                            ))
                        ) : (
                            <p className="p-3 text-gray-400 text-sm text-center">
                                Aucune devise trouvée
                            </p>
                        )}
                    </div>

                </div>
            )}
        </div>
    );
}