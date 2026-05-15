import { useState } from "react";

import {
    ShieldCheck,
    Mail,
    Lock,
    ArrowRight,
    UserPlus
} from "lucide-react";

import Register from "./Register";

export default function Login() {

    // =========================
    // STATES
    // =========================

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [showRegister, setShowRegister] =
        useState(false);

    // =========================
    // REGISTER PAGE
    // =========================

    if (showRegister) {

        return <Register />;
    }

    // =========================
    // LOGIN
    // =========================

    const handleLogin = async () => {

        if (!email || !password) {

            alert(
                "Veuillez remplir tous les champs"
            );

            return;
        }

        try {

            setLoading(true);

            const response = await fetch(
                "/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({
                        email,
                        password,
                    }),
                }
            );

            if (!response.ok) {

                throw new Error(
                    "Erreur connexion"
                );
            }

            const data =
                await response.json();

            // =========================
            // SAVE USER
            // =========================

            localStorage.setItem(
                "user",
                JSON.stringify(data)
            );

            // =========================
            // REDIRECTION
            // =========================

            if (data.role === "ADMIN") {

                window.location.href = "/";

            } else {

                window.location.href = "/";
            }

        } catch (error) {

            console.error(error);

            alert(
                "Email ou mot de passe incorrect"
            );

        } finally {

            setLoading(false);
        }
    };

    // =========================
    // UI
    // =========================

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#dbeafe] via-[#eff6ff] to-[#bfdbfe] px-4">

            {/* CARD */}

            <div className="w-full max-w-md bg-white rounded-[36px] overflow-hidden shadow-[0_25px_80px_rgba(37,99,235,0.18)] border border-white">

                {/* HEADER */}

                <div className="bg-gradient-to-r from-[#0B3D91] via-[#1748a5] to-[#2563eb] px-8 py-10 text-white relative overflow-hidden">

                    <div className="absolute top-0 right-0 w-52 h-52 bg-white/10 rounded-full blur-3xl -translate-y-20 translate-x-16" />

                    <div className="relative flex flex-col items-center">

                        <div className="w-24 h-24 rounded-[28px] bg-white/15 border border-white/20 flex items-center justify-center shadow-2xl mb-5">

                            <ShieldCheck size={46} />

                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight">

                            BOA Login

                        </h1>

                        <p className="text-white/80 mt-3 text-center">

                            Plateforme intelligente Bank Of Africa

                        </p>

                    </div>

                </div>

                {/* CONTENT */}

                <div className="p-8">

                    {/* EMAIL */}

                    <div className="mb-5">

                        <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-widest">

                            Adresse email

                        </label>

                        <div className="relative">

                            <Mail
                                size={20}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="email"
                                placeholder="example@gmail.com"
                                className="w-full h-16 rounded-3xl border border-[#dbeafe] bg-[#f8fbff] pl-14 pr-5 text-lg font-medium outline-none focus:border-[#2563eb] focus:ring-4 focus:ring-[#2563eb]/10 transition-all"
                                value={email}
                                onChange={(e) =>
                                    setEmail(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>

                    {/* PASSWORD */}

                    <div className="mb-7">

                        <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-widest">

                            Mot de passe

                        </label>

                        <div className="relative">

                            <Lock
                                size={20}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full h-16 rounded-3xl border border-[#dbeafe] bg-[#f8fbff] pl-14 pr-5 text-lg font-medium outline-none focus:border-[#2563eb] focus:ring-4 focus:ring-[#2563eb]/10 transition-all"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>

                    {/* BUTTON LOGIN */}

                    <button
                        onClick={handleLogin}
                        disabled={loading}
                        className="w-full h-16 rounded-3xl bg-gradient-to-r from-[#0B3D91] via-[#1748a5] to-[#2563eb] text-white text-xl font-bold shadow-[0_10px_35px_rgba(37,99,235,0.35)] hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                    >

                        {loading
                            ? "Connexion..."
                            : (
                                <>
                                    Se connecter
                                    <ArrowRight size={22} />
                                </>
                            )}

                    </button>

                    {/* DIVIDER */}

                    <div className="flex items-center gap-4 my-7">

                        <div className="flex-1 h-[1px] bg-gray-200" />

                        <span className="text-gray-400 text-sm font-medium">

                            OU

                        </span>

                        <div className="flex-1 h-[1px] bg-gray-200" />

                    </div>

                    {/* REGISTER */}

                    <button
                        onClick={() =>
                            setShowRegister(true)
                        }
                        className="w-full h-16 rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 text-white text-lg font-bold shadow-[0_10px_35px_rgba(34,197,94,0.25)] hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                    >

                        <UserPlus size={22} />

                        Créer un compte

                    </button>

                    {/* FOOTER */}

                    <div className="mt-8 text-center">

                        <p className="text-gray-500 text-sm">

                            Sécurité bancaire • Connexion protégée • BOA Smart Platform

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}