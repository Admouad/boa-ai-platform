import { useEffect, useState } from "react";

import {
    Wallet,
    Home,
    Car,
    ShoppingCart,
    Calendar,
    Building2,
    User,
    BadgeDollarSign,
    Percent,
    Clock3
} from "lucide-react";

import {
    simulateLoan,
    submitLoanRequest,
    getLoanRequests,
    LoanResult,
    LoanRequest
} from "../services/loanService";

export default function Loan() {

    // =========================
    // USER CONNECTÉ
    // =========================

    const user =
        JSON.parse(localStorage.getItem("user") || "{}");

    // =========================
    // STATES
    // =========================

    const [salary, setSalary] =
        useState("");

    const [months, setMonths] =
        useState(60);

    const [type, setType] =
        useState("immobilier");

    const [rate, setRate] =
        useState(4.5);

    const [loading, setLoading] =
        useState(false);

    const [requestSuccess, setRequestSuccess] =
        useState(false);

    const [result, setResult] =
        useState<LoanResult | null>(null);

    const [requests, setRequests] =
        useState<LoanRequest[]>([]);

    // =========================
    // LIMITES
    // =========================

    const limits = {

        immobilier: {
            min: 60,
            max: 300,
            rate: 4.5
        },

        auto: {
            min: 12,
            max: 84,
            rate: 6
        },

        consommation: {
            min: 6,
            max: 60,
            rate: 8
        }
    };

    // =========================
    // LOAD REQUESTS
    // =========================

    const loadRequests = async () => {

        try {

            const data =
                await getLoanRequests();

            const filtered =
                data.filter(
                    (request) =>
                        request.clientName === user.name
                );

            setRequests(filtered);

        } catch {

            console.log(
                "Erreur récupération demandes"
            );
        }
    };

    useEffect(() => {

        loadRequests();

    }, []);

    // =========================
    // TYPE CHANGE
    // =========================

    const handleTypeChange = (
        newType: string
    ) => {

        setType(newType);

        const selected =
            limits[
                newType as keyof typeof limits
            ];

        setMonths(selected.min);

        setRate(selected.rate);
    };

    // =========================
    // SIMULATION
    // =========================

    const handleSimulation = async () => {

        if (!salary) {

            alert(
                "Veuillez entrer votre salaire"
            );

            return;
        }

        try {

            setLoading(true);

            setRequestSuccess(false);

            const data =
                await simulateLoan(

                    Number(salary),

                    months,

                    type,

                    rate
                );

            setResult(data);

        } catch {

            alert(
                "Erreur backend"
            );

        } finally {

            setLoading(false);
        }
    };

    // =========================
    // DEMANDE CREDIT
    // =========================

    const handleLoanRequest = async () => {

        if (!result) return;

        try {

            await submitLoanRequest({

                clientName: user.name,

                salary: Number(salary),

                loanAmount: result.loanAmount,

                months: months,

                type: type
            });

            setRequestSuccess(true);

            loadRequests();

        } catch {

            alert(
                "Erreur envoi demande crédit"
            );
        }
    };

    return (

        <div className="flex-1 overflow-auto bg-gradient-to-br from-[#eef4ff] via-[#f7fbff] to-[#dbeafe] min-h-screen p-6">

            <div className="max-w-5xl mx-auto">

                {/* USER CARD */}

                <div className="relative overflow-hidden bg-gradient-to-r from-[#0B3D91] via-[#1748a5] to-[#2563eb] rounded-[34px] p-7 text-white mb-8 shadow-[0_20px_60px_rgba(37,99,235,0.35)]">

                    <div className="relative flex items-center gap-6">

                        <div className="w-24 h-24 rounded-[28px] bg-white/15 flex items-center justify-center border border-white/20 shadow-2xl">

                            <User size={42} />

                        </div>

                        <div>

                            <h1 className="text-4xl font-extrabold">

                                {user.name}

                            </h1>

                            <p className="text-white/80 mt-2 text-lg">

                                Plateforme intelligente de simulation BOA

                            </p>

                            <div className="mt-4 inline-flex items-center gap-2 bg-white/15 px-5 py-2 rounded-full">

                                <BadgeDollarSign size={18} />

                                <span className="font-semibold">

                                    Crédit sécurisé & calcul intelligent

                                </span>

                            </div>

                        </div>

                    </div>

                </div>

                {/* MAIN */}

                <div className="bg-white rounded-[34px] overflow-hidden border border-white shadow-[0_10px_60px_rgba(11,61,145,0.12)]">

                    {/* HEADER */}

                    <div className="bg-gradient-to-r from-[#0B3D91] via-[#1748a5] to-[#2563eb] px-8 py-7 text-white">

                        <div className="flex items-center gap-5">

                            <div className="w-20 h-20 rounded-[24px] bg-white/15 flex items-center justify-center">

                                <Wallet size={34} />

                            </div>

                            <div>

                                <h1 className="text-4xl font-extrabold">

                                    Simulation Crédit

                                </h1>

                                <p className="text-white/80 mt-1 text-lg">

                                    Bank Of Africa • Crédit Personnel Intelligent

                                </p>

                            </div>

                        </div>

                    </div>

                    {/* CONTENT */}

                    <div className="p-8 space-y-10">

                        {/* SALAIRE */}

                        <div>

                            <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-widest">

                                Salaire mensuel (MAD)

                            </label>

                            <input
                                type="number"
                                value={salary}
                                onChange={(e) =>
                                    setSalary(
                                        e.target.value
                                    )
                                }
                                placeholder="Ex : 12000"
                                className="w-full h-16 rounded-3xl border border-[#dbeafe] px-6 text-2xl font-bold"
                            />

                        </div>

                        {/* TYPE CREDIT */}

                        <div>

                            <label className="block text-sm font-bold text-gray-700 mb-5 uppercase tracking-widest">

                                Type de crédit

                            </label>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                                {[
                                    {
                                        id: "immobilier",
                                        label: "Immobilier",
                                        icon: <Home size={30} />
                                    },

                                    {
                                        id: "auto",
                                        label: "Auto",
                                        icon: <Car size={30} />
                                    },

                                    {
                                        id: "consommation",
                                        label: "Consommation",
                                        icon: <ShoppingCart size={30} />
                                    }

                                ].map((item) => (

                                    <button
                                        key={item.id}
                                        onClick={() =>
                                            handleTypeChange(
                                                item.id
                                            )
                                        }
                                        className={`rounded-[28px] p-6 border transition-all duration-300 ${
    type === item.id
        ? "bg-gradient-to-br from-[#0B3D91] to-[#2563eb] text-white shadow-xl scale-[1.02]"
        : "bg-white hover:border-[#2563eb]"
}`}
                                    >

                                        <div className="flex flex-col items-center gap-4">

                                            {item.icon}

                                            <span className="font-bold text-lg">

                                                {item.label}

                                            </span>

                                        </div>

                                    </button>

                                ))}

                            </div>

                        </div>

                        {/* DURÉE */}

                        <div>

                            <div className="flex items-center justify-between mb-4">

                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">

                                    Durée du crédit

                                </label>

                                <div className="bg-[#eff6ff] text-[#0B3D91] px-5 py-2 rounded-full font-bold text-lg shadow">

                                    {months} mois

                                </div>

                            </div>

                            <div className="bg-[#f8fbff] border border-[#dbeafe] rounded-[30px] p-6">

                                <input
                                    type="range"
                                    min={
                                        limits[
                                            type as keyof typeof limits
                                        ].min
                                    }
                                    max={
                                        limits[
                                            type as keyof typeof limits
                                        ].max
                                    }
                                    value={months}
                                    onChange={(e) =>
                                        setMonths(
                                            Number(e.target.value)
                                        )
                                    }
                                    className="w-full h-3 rounded-lg cursor-pointer accent-[#2563eb]"
                                />

                                <div className="flex justify-between mt-4 text-sm font-semibold text-gray-500">

                                    <span>

                                        {
                                            limits[
                                                type as keyof typeof limits
                                            ].min
                                        }

                                        mois

                                    </span>

                                    <span>

                                        {
                                            limits[
                                                type as keyof typeof limits
                                            ].max
                                        }

                                        mois

                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* TAUX MODIFIABLE */}

                        <div>

                            <div className="flex items-center justify-between mb-4">

                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">

                                    Taux annuel personnalisé

                                </label>

                                <div className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-bold text-lg shadow flex items-center gap-2">

                                    <Percent size={18} />

                                    {rate.toFixed(1)}%

                                </div>

                            </div>

                            <div className="bg-gradient-to-r from-[#f8fbff] to-[#edf5ff] border border-[#dbeafe] rounded-[30px] p-6">

                                {/* IMMOBILIER */}

                                {type === "immobilier" && (

                                    <>

                                        <div className="flex items-center justify-between mb-5">

                                            <div>

                                                <h3 className="text-2xl font-extrabold text-[#0B3D91]">

                                                    Crédit Immobilier

                                                </h3>

                                                <p className="text-gray-500 mt-1">

                                                    Taux immobilier BOA personnalisable

                                                </p>

                                            </div>

                                            <div className="text-right">

                                                <h2 className="text-5xl font-extrabold text-[#2563eb]">

                                                    {rate.toFixed(1)}%

                                                </h2>

                                                <p className="text-sm text-gray-500">

                                                    Min 3% • Max 7%

                                                </p>

                                            </div>

                                        </div>

                                        <input
                                            type="range"
                                            min={3}
                                            max={7}
                                            step={0.1}
                                            value={rate}
                                            onChange={(e) =>
                                                setRate(
                                                    Number(e.target.value)
                                                )
                                            }
                                            className="w-full h-3 rounded-lg cursor-pointer accent-[#2563eb]"
                                        />

                                    </>

                                )}

                                {/* AUTO */}

                                {type === "auto" && (

                                    <>

                                        <div className="flex items-center justify-between mb-5">

                                            <div>

                                                <h3 className="text-2xl font-extrabold text-orange-700">

                                                    Crédit Automobile

                                                </h3>

                                                <p className="text-gray-500 mt-1">

                                                    Taux auto BOA personnalisable

                                                </p>

                                            </div>

                                            <div className="text-right">

                                                <h2 className="text-5xl font-extrabold text-orange-600">

                                                    {rate.toFixed(1)}%

                                                </h2>

                                                <p className="text-sm text-gray-500">

                                                    Min 4% • Max 10%

                                                </p>

                                            </div>

                                        </div>

                                        <input
                                            type="range"
                                            min={4}
                                            max={10}
                                            step={0.1}
                                            value={rate}
                                            onChange={(e) =>
                                                setRate(
                                                    Number(e.target.value)
                                                )
                                            }
                                            className="w-full h-3 rounded-lg cursor-pointer accent-orange-500"
                                        />

                                    </>

                                )}

                                {/* CONSOMMATION */}

                                {type === "consommation" && (

                                    <>

                                        <div className="flex items-center justify-between mb-5">

                                            <div>

                                                <h3 className="text-2xl font-extrabold text-purple-700">

                                                    Crédit Consommation

                                                </h3>

                                                <p className="text-gray-500 mt-1">

                                                    Taux consommation personnalisable

                                                </p>

                                            </div>

                                            <div className="text-right">

                                                <h2 className="text-5xl font-extrabold text-purple-600">

                                                    {rate.toFixed(1)}%

                                                </h2>

                                                <p className="text-sm text-gray-500">

                                                    Min 5% • Max 15%

                                                </p>

                                            </div>

                                        </div>

                                        <input
                                            type="range"
                                            min={5}
                                            max={15}
                                            step={0.1}
                                            value={rate}
                                            onChange={(e) =>
                                                setRate(
                                                    Number(e.target.value)
                                                )
                                            }
                                            className="w-full h-3 rounded-lg cursor-pointer accent-purple-500"
                                        />

                                    </>

                                )}

                            </div>

                        </div>

                        {/* BUTTON */}

                        <button
                            onClick={
                                handleSimulation
                            }
                            className="w-full h-16 rounded-3xl bg-gradient-to-r from-[#0B3D91] to-[#2563eb] text-white text-xl font-bold hover:scale-[1.01] transition-all"
                        >

                            Calculer maintenant

                        </button>

                        {/* LOADING */}

                        {loading && (

                            <div className="text-center text-[#0B3D91] font-bold text-lg">

                                Chargement...

                            </div>

                        )}

                        {/* RESULT */}

                        {result &&
                            !result.error && (

                                <div className="bg-gradient-to-br from-[#f8fbff] via-white to-[#edf5ff] rounded-[32px] p-8 border border-[#dbeafe]">

                                    <div className="text-center mb-8">

                                        <h2 className="text-3xl font-extrabold text-[#0B3D91]">

                                            Résultat de simulation

                                        </h2>

                                    </div>

                                    {/* TOP */}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                        <div className="bg-white rounded-[28px] p-6 shadow">

                                            <div className="flex items-center gap-3 mb-3">

                                                <Calendar
                                                    size={20}
                                                    className="text-[#0B3D91]"
                                                />

                                                <p className="text-gray-500">

                                                    Mensualité max

                                                </p>

                                            </div>

                                            <h3 className="text-4xl font-extrabold text-[#0B3D91]">

                                                {result.maxMonthly.toLocaleString()} MAD

                                            </h3>

                                        </div>

                                        <div className="bg-white rounded-[28px] p-6 shadow">

                                            <div className="flex items-center gap-3 mb-3">

                                                <Building2
                                                    size={20}
                                                    className="text-green-600"
                                                />

                                                <p className="text-gray-500">

                                                    Montant crédit

                                                </p>

                                            </div>

                                            <h3 className="text-4xl font-extrabold text-green-600">

                                                {result.loanAmount.toLocaleString()} MAD

                                            </h3>

                                        </div>

                                    </div>

                                    {/* DETAILS */}

                                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">

                                        <div className="bg-red-50 rounded-[28px] p-6">

                                            <p className="text-red-500 mb-2">

                                                Intérêts à payer

                                            </p>

                                            <h3 className="text-3xl font-extrabold text-red-600">

                                                {(result.totalPaid - result.loanAmount).toLocaleString()} MAD

                                            </h3>

                                        </div>

                                        <div className="bg-blue-50 rounded-[28px] p-6">

                                            <p className="text-blue-500 mb-2">

                                                Total à rembourser

                                            </p>

                                            <h3 className="text-3xl font-extrabold text-blue-700">

                                                {result.totalPaid.toLocaleString()} MAD

                                            </h3>

                                        </div>

                                        <div className="bg-green-50 rounded-[28px] p-6">

                                            <p className="text-green-600 mb-2">

                                                Durée choisie

                                            </p>

                                            <h3 className="text-3xl font-extrabold text-green-700 flex items-center gap-2">

                                                <Clock3 size={28} />

                                                {months} mois

                                            </h3>

                                        </div>

                                    </div>

                                    {/* BUTTON */}

                                    <div className="mt-8">

                                        <button
                                            onClick={
                                                handleLoanRequest
                                            }
                                            className="w-full h-16 rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xl font-bold hover:scale-[1.01] transition-all"
                                        >

                                            Demander ce crédit

                                        </button>

                                    </div>

                                    {/* SUCCESS */}

                                    {requestSuccess && (

                                        <div className="mt-5 bg-green-50 border border-green-200 rounded-3xl p-5 text-center">

                                            <p className="text-green-700 font-bold text-lg">

                                                ✅ Votre demande de crédit a été envoyée

                                            </p>

                                        </div>

                                    )}

                                </div>

                            )}

                        {/* MES DEMANDES */}

                        <div className="bg-[#f8fbff] border border-[#dbeafe] rounded-[30px] p-6">

                            <h2 className="text-2xl font-bold text-[#0B3D91] mb-5">

                                Mes demandes de crédit

                            </h2>

                            {requests.length === 0 ? (

                                <div className="text-center text-gray-500 py-6">

                                    Aucune demande trouvée

                                </div>

                            ) : (

                                <div className="space-y-4">

                                    {requests.map((request) => (

                                        <div
                                            key={request.id}
                                            className="bg-white rounded-2xl p-5 shadow border border-[#edf3ff]"
                                        >

                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                                <div>

                                                    <h3 className="text-xl font-bold text-[#0B3D91]">

                                                        {request.loanAmount.toLocaleString()} MAD

                                                    </h3>

                                                    <p className="text-gray-500">

                                                        {request.type} • {request.months} mois

                                                    </p>

                                                </div>

                                                <div>

                                                    {request.status === "PENDING" && (

                                                        <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-bold">

                                                            En attente

                                                        </span>

                                                    )}

                                                    {request.status === "APPROVED" && (

                                                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold">

                                                            Accepté

                                                        </span>

                                                    )}

                                                    {request.status === "REJECTED" && (

                                                        <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-bold">

                                                            Refusé

                                                        </span>

                                                    )}

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

