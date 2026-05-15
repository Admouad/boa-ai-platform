import {
    MessageSquare,
    History,
    Zap,
    TrendingUp,
    Brain,
    Repeat,
    Banknote,
    ShieldCheck,
    Users,
    Activity
} from 'lucide-react';

import boaLogo from '../assets/boa-logo.png';

// =========================
// TYPES
// =========================

type Page =
    | 'chat'
    | 'history'
    | 'convert'
    | 'loan'
    | 'admin'
    | 'users'
    | 'monitoring';

interface SidebarProps {

    currentPage: Page;

    onNavigate: (page: Page) => void;
}

export default function Sidebar({

                                    currentPage,

                                    onNavigate

                                }: SidebarProps) {

    // =========================
    // USER SESSION
    // =========================

    const storedUser =
        localStorage.getItem('user');

    const user =
        storedUser
            ? JSON.parse(storedUser)
            : null;

    // =========================
    // ROLE ADMIN
    // =========================

    const isAdmin =
        user?.role === 'ADMIN';

    // =========================
    // UI
    // =========================

    return (

        <div className="w-64 bg-gradient-to-b from-[#0B3D91] via-[#08306B] to-[#041B3A] text-white h-screen flex flex-col shadow-2xl">

            {/* HEADER */}

            <div className="p-6 border-b border-white/10 bg-gradient-to-r from-[#0B3D91] to-transparent">

                <div className="flex items-center gap-3 mb-4">

                    <img
                        src={boaLogo}
                        alt="Bank of Africa"
                        className="w-12 h-12 rounded-xl bg-white p-1 shadow-lg"
                    />

                    <div>

                        <h1 className="font-bold text-lg leading-tight">

                            Bank of Africa

                        </h1>

                        <p className="text-white/80 text-xs">

                            Assistance en ligne

                        </p>

                    </div>

                </div>

            </div>

            {/* NAVIGATION */}

            <nav className="flex-1 p-4 space-y-2">

                <div className="flex items-center gap-2 px-4 py-2 text-white/80 text-xs font-semibold uppercase tracking-wider">

                    <Zap size={14} />

                    <span>

                        Navigation

                    </span>

                </div>

                {/* CLIENT MENU */}

                {!isAdmin && (

                    <>

                        {/* CHAT */}

                        <button
                            onClick={() => onNavigate('chat')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                currentPage === 'chat'
                                    ? 'bg-white text-[#0B3D91] shadow-lg scale-105'
                                    : 'text-white/90 hover:bg-white/10'
                            }`}
                        >

                            <MessageSquare size={20} />

                            <span className="font-medium">

                                Session en cours

                            </span>

                        </button>

                        {/* HISTORY */}

                        <button
                            onClick={() => onNavigate('history')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                currentPage === 'history'
                                    ? 'bg-white text-[#0B3D91] shadow-lg scale-105'
                                    : 'text-white/90 hover:bg-white/10'
                            }`}
                        >

                            <History size={20} />

                            <span className="font-medium">

                                Historique

                            </span>

                        </button>

                        {/* CONVERT */}

                        <button
                            onClick={() => onNavigate('convert')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                currentPage === 'convert'
                                    ? 'bg-white text-[#0B3D91] shadow-lg scale-105'
                                    : 'text-white/90 hover:bg-white/10'
                            }`}
                        >

                            <Repeat size={20} />

                            <span className="font-medium">

                                Conversion & Taux

                            </span>

                        </button>

                        {/* LOAN */}

                        <button
                            onClick={() => onNavigate('loan')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                currentPage === 'loan'
                                    ? 'bg-white text-[#0B3D91] shadow-lg scale-105'
                                    : 'text-white/90 hover:bg-white/10'
                            }`}
                        >

                            <Banknote size={20} />

                            <span className="font-medium">

                                Simulation Crédit

                            </span>

                        </button>

                    </>

                )}

                {/* ADMIN MENU */}

                {isAdmin && (

                    <>

                        {/* DASHBOARD */}

                        <button
                            onClick={() => onNavigate('admin')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                currentPage === 'admin'
                                    ? 'bg-white text-[#0B3D91] shadow-lg scale-105'
                                    : 'text-white/90 hover:bg-white/10'
                            }`}
                        >

                            <ShieldCheck size={20} />

                            <span className="font-medium">

                                Dashboard Admin

                            </span>

                        </button>

                        {/* USERS */}

                        <button
                            onClick={() => onNavigate('users')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                currentPage === 'users'
                                    ? 'bg-white text-[#0B3D91] shadow-lg scale-105'
                                    : 'text-white/90 hover:bg-white/10'
                            }`}
                        >

                            <Users size={20} />

                            <span className="font-medium">

                                Gestion Utilisateurs

                            </span>

                        </button>

                        {/* MONITORING */}

                        <button
                            onClick={() => onNavigate('monitoring')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                currentPage === 'monitoring'
                                    ? 'bg-white text-[#0B3D91] shadow-lg scale-105'
                                    : 'text-white/90 hover:bg-white/10'
                            }`}
                        >

                            <Activity size={20} />

                            <span className="font-medium">

                                Supervision Système

                            </span>

                        </button>

                    </>

                )}

            </nav>

            {/* FOOTER */}

            <div className="p-4 space-y-3 border-t border-white/10">

                <div className="bg-gradient-to-r from-white/10 to-[#35B8C6]/20 rounded-lg p-4 backdrop-blur-sm border border-white/10">

                    <div className="flex items-center gap-2 mb-3">

                        <Brain
                            size={16}
                            className="text-[#35B8C6]"
                        />

                        <p className="text-xs font-bold text-white/90">

                            TECHNOLOGIE IA

                        </p>

                    </div>

                    <p className="text-xs text-white/80 leading-relaxed mb-2">

                        NLP avancé + Recherche FAQ intelligente

                    </p>

                    <div className="flex items-center gap-2">

                        <TrendingUp
                            size={14}
                            className="text-[#35B8C6]"
                        />

                        <span className="text-xs text-white/90 font-semibold">

                            Historique & suivi

                        </span>

                    </div>

                </div>

            </div>

        </div>
    );
}