import { useEffect, useState } from "react";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis
} from "recharts";

// =========================
// INTERFACES
// =========================

interface LoanRequest {

    id: number;

    clientName: string;

    salary: number;

    loanAmount: number;

    months: number;

    type: string;

    status: string;
}

interface AdminStats {

    totalUsers: number;

    totalLoans: number;

    approvedLoans: number;

    rejectedLoans: number;
}

export default function AdminDashboard() {

    // =========================
    // STATES
    // =========================

    const [requests, setRequests] =
        useState<LoanRequest[]>([]);

    const [stats, setStats] =
        useState<AdminStats | null>(null);

    const [showPasswordModal, setShowPasswordModal] =
        useState(false);

    const [adminPassword, setAdminPassword] =
        useState("");

    const [pendingAction, setPendingAction] =
        useState<(() => void) | null>(null);

    // =========================
    // FETCH REQUESTS
    // =========================

    const fetchRequests = async () => {

        try {

            const response = await fetch(
                "/api/loan-requests"
            );

            const data = await response.json();

            setRequests(data);

        } catch (error) {

            console.error(error);
        }
    };

    // =========================
    // FETCH STATS
    // =========================

    const fetchStats = async () => {

        try {

            const response = await fetch(
                "http://localhost:8081/api/admin/stats"
            );

            const data = await response.json();

            setStats(data);

        } catch (error) {

            console.error(error);
        }
    };

    // =========================
    // INIT
    // =========================

    useEffect(() => {

        fetchRequests();

        fetchStats();

    }, []);

    // =========================
    // APPROVE
    // =========================

    const approveRequest = (
        id: number
    ) => {

        setPendingAction(() => () => {

            fetch(

                `http://localhost:8081/api/loan-requests/${id}/approve`,

                {
                    method: "PUT",
                }
            )
                .then(() => {

                    fetchRequests();

                    fetchStats();

                    alert(
                        "Crédit accepté"
                    );
                });
        });

        setShowPasswordModal(true);
    };

    // =========================
    // REJECT
    // =========================

    const rejectRequest = (
        id: number
    ) => {

        setPendingAction(() => () => {

            fetch(

                `http://localhost:8081/api/loan-requests/${id}/reject`,

                {
                    method: "PUT",
                }
            )
                .then(() => {

                    fetchRequests();

                    fetchStats();

                    alert(
                        "Crédit refusé"
                    );
                });
        });

        setShowPasswordModal(true);
    };

    // =========================
    // VERIFY ADMIN PASSWORD
    // =========================

    const verifyAdminPassword =
        async () => {

            try {

                const currentUser =
                    JSON.parse(
                        localStorage.getItem("user") || "{}"
                    );

                const response =
                    await fetch(

                        "http://localhost:8081/api/auth/verify-admin-password",

                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({

                                email:
                                currentUser.email,

                                password:
                                adminPassword
                            })
                        }
                    );

                const verified =
                    await response.json();

                if (!verified) {

                    alert(
                        "Mot de passe incorrect"
                    );

                    return;
                }

                if (pendingAction) {

                    pendingAction();
                }

                setShowPasswordModal(false);

                setAdminPassword("");

            } catch (error) {

                console.error(error);

                alert(
                    "Erreur serveur"
                );
            }
        };

    // =========================
    // CHART DATA
    // =========================

    const loanChartData = [

        {
            name: "Acceptés",
            value: stats?.approvedLoans || 0
        },

        {
            name: "Refusés",
            value: stats?.rejectedLoans || 0
        },

        {
            name: "En attente",
            value:
                (stats?.totalLoans || 0)
                -
                (stats?.approvedLoans || 0)
                -
                (stats?.rejectedLoans || 0)
        }
    ];

    const userChartData = [

        {
            role: "CLIENT",
            total:
                (stats?.totalUsers || 0) - 1
        },

        {
            role: "ADMIN",
            total: 1
        }
    ];

    const COLORS = [

        "#16a34a",
        "#dc2626",
        "#f59e0b"
    ];

    // =========================
    // UI
    // =========================

    return (

        <div className="flex-1 overflow-auto bg-[#edf4ff] p-5">

            {/* HEADER */}

            <div className="bg-gradient-to-r from-[#0B3D91] to-[#2563eb] rounded-2xl p-5 text-white mb-6 shadow-lg">

                <h1 className="text-3xl font-bold mb-2">

                    Dashboard Admin

                </h1>

                <p className="text-white/80 text-sm">

                    Supervision des demandes de crédit

                </p>

            </div>

            {/* STATS */}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

                <div className="bg-white rounded-2xl p-4 shadow-lg">

                    <p className="text-gray-500 mb-2 text-sm">

                        Utilisateurs

                    </p>

                    <h2 className="text-3xl font-bold text-[#0B3D91]">

                        {stats?.totalUsers || 0}

                    </h2>

                </div>

                <div className="bg-white rounded-2xl p-4 shadow-lg">

                    <p className="text-gray-500 mb-2 text-sm">

                        Total crédits

                    </p>

                    <h2 className="text-3xl font-bold text-[#0B3D91]">

                        {stats?.totalLoans || 0}

                    </h2>

                </div>

                <div className="bg-white rounded-2xl p-4 shadow-lg">

                    <p className="text-gray-500 mb-2 text-sm">

                        Acceptés

                    </p>

                    <h2 className="text-3xl font-bold text-green-600">

                        {stats?.approvedLoans || 0}

                    </h2>

                </div>

                <div className="bg-white rounded-2xl p-4 shadow-lg">

                    <p className="text-gray-500 mb-2 text-sm">

                        Refusés

                    </p>

                    <h2 className="text-3xl font-bold text-red-500">

                        {stats?.rejectedLoans || 0}

                    </h2>

                </div>

            </div>

            {/* CHARTS */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

                {/* PIE CHART */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                    <h2 className="text-2xl font-bold text-[#0B3D91] mb-4">

                        Répartition des crédits

                    </h2>

                    <div className="h-72">

                        <ResponsiveContainer width="100%" height="100%">

                            <PieChart>

                                <Pie
                                    data={loanChartData}
                                    dataKey="value"
                                    nameKey="name"
                                    outerRadius={100}
                                    label
                                >

                                    {loanChartData.map(
                                        (_entry, index) => (

                                            <Cell
                                                key={index}
                                                fill={COLORS[index % COLORS.length]}
                                            />

                                        )
                                    )}

                                </Pie>

                                <Tooltip />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>

                </div>

                {/* BAR CHART */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                    <h2 className="text-2xl font-bold text-[#0B3D91] mb-4">

                        Utilisateurs par rôle

                    </h2>

                    <div className="h-72">

                        <ResponsiveContainer width="100%" height="100%">

                            <BarChart data={userChartData}>

                                <XAxis dataKey="role" />

                                <YAxis />

                                <Tooltip />

                                <Bar
                                    dataKey="total"
                                    fill="#2563eb"
                                    radius={[10, 10, 0, 0]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>

            </div>

            {/* TABLE */}

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                <div className="p-4 border-b">

                    <h2 className="text-2xl font-bold text-[#0B3D91]">

                        Demandes de crédit

                    </h2>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-sm">

                        <thead className="bg-[#f8fbff]">

                        <tr>

                            <th className="text-left px-4 py-4">

                                Client

                            </th>

                            <th className="text-left px-4 py-4">

                                Salaire

                            </th>

                            <th className="text-left px-4 py-4">

                                Crédit

                            </th>

                            <th className="text-left px-4 py-4">

                                Durée

                            </th>

                            <th className="text-left px-4 py-4">

                                Type

                            </th>

                            <th className="text-left px-4 py-4">

                                Statut

                            </th>

                            <th className="text-left px-4 py-4">

                                Actions

                            </th>

                        </tr>

                        </thead>

                        <tbody>

                        {requests.map((request) => (

                            <tr
                                key={request.id}
                                className="border-t hover:bg-[#f8fbff]"
                            >

                                <td className="px-4 py-4 font-semibold">

                                    {request.clientName}

                                </td>

                                <td className="px-4 py-4">

                                    {Math.round(
                                        request.salary
                                    ).toLocaleString()} MAD

                                </td>

                                <td className="px-4 py-4 font-bold text-[#0B3D91]">

                                    {Math.round(
                                        request.loanAmount
                                    ).toLocaleString()} MAD

                                </td>

                                <td className="px-4 py-4">

                                    {request.months} mois

                                </td>

                                <td className="px-4 py-4 capitalize">

                                    {request.type}

                                </td>

                                <td className="px-4 py-4">

                                    {request.status === "APPROVED" && (

                                        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold">

                                            Accepté

                                        </span>

                                    )}

                                    {request.status === "REJECTED" && (

                                        <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">

                                            Refusé

                                        </span>

                                    )}

                                    {request.status === "PENDING" && (

                                        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">

                                            En attente

                                        </span>

                                    )}

                                </td>

                                <td className="px-4 py-4">

                                    <div className="flex gap-2">

                                        {request.status !== "APPROVED" && (

                                            <button
                                                onClick={() =>
                                                    approveRequest(request.id)
                                                }
                                                className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-xl text-sm font-semibold"
                                            >

                                                Accepter

                                            </button>

                                        )}

                                        {request.status !== "REJECTED" && (

                                            <button
                                                onClick={() =>
                                                    rejectRequest(request.id)
                                                }
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl text-sm font-semibold"
                                            >

                                                Refuser

                                            </button>

                                        )}

                                    </div>

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* PASSWORD MODAL */}

            {showPasswordModal && (

                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

                    <div className="bg-white w-[420px] rounded-[30px] p-8 shadow-2xl border border-[#e5eefc]">

                        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-[#0B3D91] to-[#2563eb] flex items-center justify-center text-white text-3xl font-bold shadow-xl mb-5">

                            🔒

                        </div>

                        <h2 className="text-3xl font-extrabold text-center text-[#0B3D91]">

                            Confirmation sécurité

                        </h2>

                        <p className="text-center text-gray-500 mt-2 mb-6">

                            Entrez votre mot de passe administrateur

                        </p>

                        <input
                            type="password"
                            placeholder="Mot de passe admin"
                            value={adminPassword}
                            onChange={(e) =>
                                setAdminPassword(
                                    e.target.value
                                )
                            }
                            className="w-full border border-[#dbeafe] bg-[#f8fbff] rounded-2xl px-5 py-4 outline-none focus:border-[#2563eb] text-lg"
                        />

                        <div className="flex gap-4 mt-7">

                            <button
                                onClick={() => {

                                    setShowPasswordModal(false);

                                    setAdminPassword("");
                                }}
                                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-2xl font-bold transition-all"
                            >

                                Annuler

                            </button>

                            <button
                                onClick={verifyAdminPassword}
                                className="flex-1 bg-gradient-to-r from-[#0B3D91] to-[#2563eb] hover:opacity-90 text-white py-4 rounded-2xl font-bold shadow-xl transition-all"
                            >

                                Confirmer

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}