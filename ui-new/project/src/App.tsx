import { useState } from 'react';

import { Menu, X } from 'lucide-react';

import Sidebar from './components/Sidebar';

import Chat from './pages/Chat';

import History from './pages/History';

import Convert from './pages/Convert';

import Loan from './pages/Loan';

import AdminDashboard from './pages/AdminDashboard';

import UsersManagement from './pages/UsersManagement';

import SystemMonitoring from './pages/SystemMonitoring';

import Login from './pages/Login';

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

function App() {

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
    // STATES
    // =========================

    const [currentPage, setCurrentPage] =
        useState<Page>('chat');

    const [isSidebarOpen, setIsSidebarOpen] =
        useState(false);

    // =========================
    // NOT CONNECTED
    // =========================

    if (!user) {

        return <Login />;
    }

    // =========================
    // MAIN APP
    // =========================

    return (

        <div className="h-screen bg-gray-100 flex overflow-hidden">

            {/* OVERLAY MOBILE */}

            <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity ${
                    isSidebarOpen
                        ? 'opacity-100'
                        : 'opacity-0 pointer-events-none'
                }`}
                onClick={() =>
                    setIsSidebarOpen(false)
                }
            />

            {/* SIDEBAR */}

            <div
                className={`fixed lg:static inset-y-0 left-0 z-50 transform transition-transform ${
                    isSidebarOpen
                        ? 'translate-x-0'
                        : '-translate-x-full lg:translate-x-0'
                }`}
            >

                <Sidebar
                    currentPage={currentPage}
                    onNavigate={(page: Page) => {

                        setCurrentPage(page);

                        setIsSidebarOpen(false);
                    }}
                />

            </div>

            {/* MAIN */}

            <div className="flex-1 flex flex-col overflow-hidden">

                {/* MOBILE BUTTON */}

                <button
                    onClick={() =>
                        setIsSidebarOpen(!isSidebarOpen)
                    }
                    className="lg:hidden fixed top-4 left-4 z-30 p-2 bg-red-600 text-white rounded-lg shadow-lg"
                >

                    {isSidebarOpen
                        ? <X size={24} />
                        : <Menu size={24} />
                    }

                </button>

                {/* HEADER */}

                <div className="bg-gradient-to-r from-[#0B3D91] via-[#2563eb] to-[#1d4ed8] shadow-xl px-6 py-5 flex justify-between items-center border-b border-white/10">

                    {/* LEFT */}

                    <div className="flex items-center gap-4">

                        {/* AVATAR */}

                        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-lg flex items-center justify-center text-white text-2xl font-bold shadow-lg border border-white/20">

                            {user.name?.charAt(0)}

                        </div>

                        {/* USER INFO */}

                        <div>

                            <h1 className="text-3xl font-bold text-white tracking-wide">

                                BOA Hotline Automation

                            </h1>

                            <div className="flex items-center gap-3 mt-1">

                                <p className="text-blue-100 text-sm">

                                    Bienvenue

                                    <span className="font-semibold ml-1 text-white">

                                        {user.name}

                                    </span>

                                </p>

                                {/* ROLE */}

                                <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-md ${
                                    user.role === 'ADMIN'
                                        ? 'bg-red-500 text-white'
                                        : 'bg-green-500 text-white'
                                }`}>

                                    {user.role}

                                </span>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="flex items-center gap-4">

                        {/* DATE */}

                        <div className="hidden md:block text-right">

                            <p className="text-white font-semibold text-sm">

                                {new Date().toLocaleDateString()}

                            </p>

                            <p className="text-blue-100 text-xs">

                                BOA Smart Platform

                            </p>

                        </div>

                        {/* LOGOUT */}

                        <button
                            onClick={() => {

                                localStorage.removeItem('user');

                                window.location.reload();
                            }}
                            className="bg-red-500 hover:bg-red-600 transition-all duration-300 text-white px-5 py-3 rounded-2xl shadow-lg font-semibold"
                        >

                            Déconnexion

                        </button>

                    </div>

                </div>

                {/* PAGES */}

                <div className="flex-1 overflow-auto">

                    {currentPage === 'chat' && <Chat />}

                    {currentPage === 'history' && (

                        <History
                            onBackToChat={() =>
                                setCurrentPage('chat')
                            }
                        />

                    )}

                    {currentPage === 'convert' && <Convert />}

                    {currentPage === 'loan' && <Loan />}

                    {currentPage === 'admin' && (

                        <AdminDashboard />

                    )}

                    {currentPage === 'users' && (

                        <UsersManagement />

                    )}

                    {currentPage === 'monitoring' && (

                        <SystemMonitoring />

                    )}

                </div>

            </div>

        </div>
    );
}

export default App;