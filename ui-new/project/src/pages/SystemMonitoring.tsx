import { useEffect, useState } from "react";

import {
    Server,
    Database,
    Activity,
    Users,
    MessageSquare,
    CreditCard,
    ShieldCheck,
    CircleDot,
    TrendingUp,
    Clock3
} from "lucide-react";

// =========================
// INTERFACES
// =========================

interface AdminStats {

    totalUsers: number;

    totalLoans: number;

    approvedLoans: number;

    rejectedLoans: number;

    totalConversations?: number;
}

interface ActivityItem {

    title: string;

    description: string;

    time: string;

    type: string;
}

export default function SystemMonitoring() {

    // =========================
    // STATES
    // =========================

    const [stats, setStats] =
        useState<AdminStats | null>(null);

    const [activities, setActivities] =
        useState<ActivityItem[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [systemStatus, setSystemStatus] = useState({
        backend: false,
        database: false,
        api: false
    });

    // =========================
    // LOAD DATA
    // =========================

    useEffect(() => {

        loadStats();

        loadActivities();

        loadSystemStatus();

    }, []);

    // =========================
    // LOAD STATS
    // =========================

    const loadStats = async () => {

        try {

            const response =
                await fetch(
                    "/api/admin/stats"
                );

            const data =
                await response.json();

            setStats(data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    // =========================
    // LOAD ACTIVITIES
    // =========================

    const loadActivities = () => {

        // =========================
        // ACTIVITÉS RÉELLES
        // =========================

        const loanRequests =
            JSON.parse(
                localStorage.getItem(
                    "loanActivities"
                ) || "[]"
            );

        const chatActivities =
            JSON.parse(
                localStorage.getItem(
                    "chatActivities"
                ) || "[]"
            );

        const loginActivities =
            JSON.parse(
                localStorage.getItem(
                    "loginActivities"
                ) || "[]"
            );

        const allActivities = [

            ...loanRequests,

            ...chatActivities,

            ...loginActivities
        ];

        setActivities(
            allActivities.reverse()
        );
    };

    // =========================
    // LOAD SYSTEM STATUS
    // =========================

    const loadSystemStatus = async () => {

        try {

            const response =
                await fetch(
                    "http://localhost:8081/api/admin/system-status"
                );

            const data =
                await response.json();

            setSystemStatus(data);

        } catch (error) {

            console.error(
                "Erreur system status",
                error
            );
        }
    };

    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#eef4ff] via-[#f8fbff] to-[#dbeafe]">

                <div className="text-center">

                    <div className="w-20 h-20 border-4 border-[#2563eb] border-t-transparent rounded-full animate-spin mx-auto mb-5" />

                    <h2 className="text-2xl font-bold text-[#0B3D91]">

                        Chargement système...

                    </h2>

                </div>

            </div>
        );
    }

    // =========================
    // UI
    // =========================

    return (

        <div className="min-h-screen bg-gradient-to-br from-[#eef4ff] via-[#f8fbff] to-[#dbeafe] p-6">

            <div className="max-w-7xl mx-auto">

                {/* HEADER */}

                <div className="relative overflow-hidden bg-gradient-to-r from-[#0B3D91] via-[#1748a5] to-[#2563eb] rounded-[36px] p-8 text-white mb-8 shadow-[0_20px_60px_rgba(37,99,235,0.28)]">

                    {/* EFFECT */}

                    <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -translate-y-24 translate-x-20" />

                    <div className="relative flex items-center gap-6">

                        <div className="w-24 h-24 rounded-[30px] bg-white/15 border border-white/20 flex items-center justify-center shadow-2xl">

                            <Activity size={44} />

                        </div>

                        <div>

                            <h1 className="text-4xl font-extrabold tracking-tight">

                                Supervision Système

                            </h1>

                            <p className="text-white/80 mt-2 text-lg">

                                Monitoring intelligent • BOA Smart Platform

                            </p>

                        </div>

                    </div>

                </div>

                {/* STATUS */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

                    {/* BACKEND */}

                    <div className="bg-white rounded-[30px] shadow-lg p-6 border border-[#e5eefc]">

                        <div className="flex items-center justify-between mb-4">

                            <div>

                                <p className="text-gray-500">

                                    Backend Spring Boot

                                </p>

                                <h2 className="text-3xl font-extrabold text-green-600 mt-1">

                                    {systemStatus.backend
                                        ? "ONLINE"
                                        : "OFFLINE"}

                                </h2>

                            </div>

                            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">

                                <Server
                                    size={34}
                                    className="text-green-600"
                                />

                            </div>

                        </div>

                        <div className="flex items-center gap-2 text-green-600 font-semibold">

                            <CircleDot size={14} />

                            Système opérationnel

                        </div>

                    </div>

                    {/* DATABASE */}

                    <div className="bg-white rounded-[30px] shadow-lg p-6 border border-[#e5eefc]">

                        <div className="flex items-center justify-between mb-4">

                            <div>

                                <p className="text-gray-500">

                                    PostgreSQL Database

                                </p>

                                <h2 className="text-3xl font-extrabold text-[#2563eb] mt-1">

                                    {systemStatus.database
                                        ? "CONNECTED"
                                        : "ERROR"}

                                </h2>

                            </div>

                            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

                                <Database
                                    size={34}
                                    className="text-[#2563eb]"
                                />

                            </div>

                        </div>

                        <div className="flex items-center gap-2 text-[#2563eb] font-semibold">

                            <CircleDot size={14} />

                            Base active

                        </div>

                    </div>

                    {/* API */}

                    <div className="bg-white rounded-[30px] shadow-lg p-6 border border-[#e5eefc]">

                        <div className="flex items-center justify-between mb-4">

                            <div>

                                <p className="text-gray-500">

                                    REST API

                                </p>

                                <h2 className="text-3xl font-extrabold text-purple-600 mt-1">

                                    {systemStatus.api
                                        ? "ACTIVE"
                                        : "OFFLINE"}

                                </h2>

                            </div>

                            <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center">

                                <TrendingUp
                                    size={34}
                                    className="text-purple-600"
                                />

                            </div>

                        </div>

                        <div className="flex items-center gap-2 text-purple-600 font-semibold">

                            <CircleDot size={14} />

                            API stable

                        </div>

                    </div>

                </div>

                {/* STATS */}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">

                    {/* USERS */}

                    <div className="bg-white rounded-[30px] shadow-lg p-6 border border-[#e5eefc]">

                        <div className="flex items-center justify-between mb-5">

                            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">

                                <Users
                                    size={28}
                                    className="text-[#2563eb]"
                                />

                            </div>

                            <span className="text-gray-400 text-sm font-semibold">

                                Utilisateurs

                            </span>

                        </div>

                        <h2 className="text-4xl font-extrabold text-[#0B3D91]">

                            {stats?.totalUsers || 0}

                        </h2>

                    </div>

                    {/* CONVERSATIONS */}

                    <div className="bg-white rounded-[30px] shadow-lg p-6 border border-[#e5eefc]">

                        <div className="flex items-center justify-between mb-5">

                            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">

                                <MessageSquare
                                    size={28}
                                    className="text-green-600"
                                />

                            </div>

                            <span className="text-gray-400 text-sm font-semibold">

                                Conversations

                            </span>

                        </div>

                        <h2 className="text-4xl font-extrabold text-green-600">

                            {stats?.totalConversations || 0}

                        </h2>

                    </div>

                    {/* LOANS */}

                    <div className="bg-white rounded-[30px] shadow-lg p-6 border border-[#e5eefc]">

                        <div className="flex items-center justify-between mb-5">

                            <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center">

                                <CreditCard
                                    size={28}
                                    className="text-orange-500"
                                />

                            </div>

                            <span className="text-gray-400 text-sm font-semibold">

                                Crédits

                            </span>

                        </div>

                        <h2 className="text-4xl font-extrabold text-orange-500">

                            {stats?.totalLoans || 0}

                        </h2>

                    </div>

                    {/* SECURITY */}

                    <div className="bg-white rounded-[30px] shadow-lg p-6 border border-[#e5eefc]">

                        <div className="flex items-center justify-between mb-5">

                            <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">

                                <ShieldCheck
                                    size={28}
                                    className="text-red-500"
                                />

                            </div>

                            <span className="text-gray-400 text-sm font-semibold">

                                Sécurité

                            </span>

                        </div>

                        <h2 className="text-2xl font-extrabold text-red-500">

                            SECURE

                        </h2>

                    </div>

                </div>

                {/* ACTIVITÉS */}

                <div className="bg-white rounded-[34px] overflow-hidden shadow-[0_10px_60px_rgba(11,61,145,0.10)] border border-[#e5eefc]">

                    {/* HEADER */}

                    <div className="px-8 py-6 border-b border-[#edf3ff]">

                        <h2 className="text-3xl font-extrabold text-[#0B3D91]">

                            Activité Système Réelle

                        </h2>

                        <p className="text-gray-500 mt-1">

                            Activités récentes des utilisateurs et administrateurs

                        </p>

                    </div>

                    {/* CONTENT */}

                    <div className="divide-y">

                        {activities.length === 0 ? (

                            <div className="p-10 text-center">

                                <Clock3
                                    size={50}
                                    className="mx-auto text-gray-300 mb-4"
                                />

                                <h3 className="text-2xl font-bold text-gray-500">

                                    Aucune activité trouvée

                                </h3>

                            </div>

                        ) : (

                            activities.map(
                                (
                                    activity,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="p-6 flex justify-between items-center hover:bg-[#f8fbff] transition-all"
                                    >

                                        <div>

                                            <h3 className="font-bold text-[#0B3D91] text-lg">

                                                {activity.title}

                                            </h3>

                                            <p className="text-gray-500 mt-1">

                                                {activity.description}

                                            </p>

                                        </div>

                                        <div className="text-sm text-gray-400 font-semibold">

                                            {activity.time}

                                        </div>

                                    </div>

                                )
                            )

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}