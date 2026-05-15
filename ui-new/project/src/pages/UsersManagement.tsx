import { useEffect, useState } from "react";

import {
    Users,
    Trash2,
    Mail,
    Crown,
    UserCircle2
} from "lucide-react";

interface User {

    id: number;

    name: string;

    email: string;

    role: string;
}

export default function UsersManagement() {

    // =========================
    // STATES
    // =========================

    const [users, setUsers] =
        useState<User[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [showPasswordModal, setShowPasswordModal] =
        useState(false);

    const [adminPassword, setAdminPassword] =
        useState("");

    const [pendingAction, setPendingAction] =
        useState<(() => void) | null>(null);

    // =========================
    // LOAD USERS
    // =========================

    useEffect(() => {

        fetch(
            "http://localhost:8081/api/admin/users"
        )
            .then((res) => res.json())
            .then((data) => {

                setUsers(data);

                setLoading(false);
            });

    }, []);

    // =========================
    // DELETE USER
    // =========================

    const deleteUser = (
        id: number
    ) => {

        setPendingAction(() => () => {

            fetch(

                `http://localhost:8081/api/admin/users/${id}`,

                {
                    method: "DELETE",
                }
            )
                .then(() => {

                    setUsers(

                        users.filter(
                            (user) =>
                                user.id !== id
                        )
                    );

                    alert(
                        "Utilisateur supprimé"
                    );
                });
        });

        setShowPasswordModal(true);
    };

    // =========================
    // CHANGE ROLE
    // =========================

    const changeRole = (

        id: number,

        role: string

    ) => {

        setPendingAction(() => () => {

            fetch(

                `http://localhost:8081/api/admin/users/${id}/role?role=${role}`,

                {
                    method: "PUT",
                }
            )
                .then(() => {

                    setUsers(

                        users.map((user) =>

                            user.id === id
                                ? {
                                    ...user,
                                    role
                                }
                                : user
                        )
                    );

                    alert(
                        "Rôle modifié"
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

                        "/api/auth/verify-admin-password",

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
    // UI
    // =========================

    return (

        <div className="min-h-screen bg-gradient-to-br from-[#eef4ff] via-[#f8fbff] to-[#dbeafe] p-6">

            <div className="max-w-7xl mx-auto">

                {/* HEADER */}

                <div className="relative overflow-hidden bg-gradient-to-r from-[#0B3D91] via-[#1748a5] to-[#2563eb] rounded-[34px] p-8 text-white mb-8 shadow-[0_20px_60px_rgba(37,99,235,0.30)]">

                    <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-y-20 translate-x-20" />

                    <div className="relative flex items-center gap-6">

                        <div className="w-24 h-24 rounded-[28px] bg-white/15 border border-white/20 flex items-center justify-center shadow-2xl">

                            <Users size={42} />

                        </div>

                        <div>

                            <h1 className="text-4xl font-extrabold tracking-tight">

                                Gestion Utilisateurs

                            </h1>

                            <p className="text-white/80 mt-2 text-lg">

                                Administration sécurisée des comptes BOA

                            </p>

                        </div>

                    </div>

                </div>

                {/* STATS */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white rounded-[28px] p-6 shadow border border-[#e5eefc]">

                        <p className="text-gray-500 mb-2">

                            Total utilisateurs

                        </p>

                        <h2 className="text-4xl font-extrabold text-[#0B3D91]">

                            {users.length}

                        </h2>

                    </div>

                    <div className="bg-white rounded-[28px] p-6 shadow border border-[#e5eefc]">

                        <p className="text-gray-500 mb-2">

                            Administrateurs

                        </p>

                        <h2 className="text-4xl font-extrabold text-[#2563eb]">

                            {
                                users.filter(
                                    (u) =>
                                        u.role === "ADMIN"
                                ).length
                            }

                        </h2>

                    </div>

                    <div className="bg-white rounded-[28px] p-6 shadow border border-[#e5eefc]">

                        <p className="text-gray-500 mb-2">

                            Clients

                        </p>

                        <h2 className="text-4xl font-extrabold text-green-600">

                            {
                                users.filter(
                                    (u) =>
                                        u.role === "CLIENT"
                                ).length
                            }

                        </h2>

                    </div>

                </div>

                {/* TABLE */}

                <div className="bg-white rounded-[34px] overflow-hidden shadow-[0_10px_60px_rgba(11,61,145,0.10)] border border-[#e5eefc]">

                    <div className="px-8 py-6 border-b border-[#edf3ff] flex items-center justify-between">

                        <div>

                            <h2 className="text-3xl font-extrabold text-[#0B3D91]">

                                Liste des utilisateurs

                            </h2>

                            <p className="text-gray-500 mt-1">

                                Gestion des accès et permissions

                            </p>

                        </div>

                        <div className="bg-[#eff6ff] text-[#2563eb] px-5 py-3 rounded-2xl font-bold">

                            {users.length} comptes

                        </div>

                    </div>

                    {loading ? (

                        <div className="p-10 text-center text-[#0B3D91] font-bold text-xl">

                            Chargement...

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead className="bg-[#f8fbff]">

                                <tr>

                                    <th className="text-left px-8 py-5 text-gray-500 font-bold uppercase tracking-widest text-sm">

                                        Utilisateur

                                    </th>

                                    <th className="text-left px-8 py-5 text-gray-500 font-bold uppercase tracking-widest text-sm">

                                        Email

                                    </th>

                                    <th className="text-left px-8 py-5 text-gray-500 font-bold uppercase tracking-widest text-sm">

                                        Rôle

                                    </th>

                                    <th className="text-left px-8 py-5 text-gray-500 font-bold uppercase tracking-widest text-sm">

                                        Actions

                                    </th>

                                </tr>

                                </thead>

                                <tbody>

                                {users.map((user) => (

                                    <tr
                                        key={user.id}
                                        className="border-t border-[#edf3ff] hover:bg-[#f8fbff] transition-all"
                                    >

                                        <td className="px-8 py-6">

                                            <div className="flex items-center gap-4">

                                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#0B3D91] to-[#2563eb] text-white flex items-center justify-center font-bold text-xl shadow-lg">

                                                    {user.name
                                                        .charAt(0)
                                                        .toUpperCase()}

                                                </div>

                                                <div>

                                                    <h3 className="font-bold text-[#0B3D91] text-lg">

                                                        {user.name}

                                                    </h3>

                                                    <p className="text-gray-500 text-sm">

                                                        ID : {user.id}

                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        <td className="px-8 py-6">

                                            <div className="flex items-center gap-3 text-gray-700 font-medium">

                                                <Mail
                                                    size={18}
                                                    className="text-[#2563eb]"
                                                />

                                                {user.email}

                                            </div>

                                        </td>

                                        <td className="px-8 py-6">

                                            <div className="flex items-center gap-4">

                                                {user.role === "ADMIN" ? (

                                                    <div className="inline-flex items-center gap-2 bg-blue-100 text-[#0B3D91] px-4 py-2 rounded-full font-bold">

                                                        <Crown size={18} />

                                                        ADMIN

                                                    </div>

                                                ) : (

                                                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold">

                                                        <UserCircle2 size={18} />

                                                        CLIENT

                                                    </div>

                                                )}

                                                <select
                                                    value={user.role}
                                                    onChange={(e) =>
                                                        changeRole(
                                                            user.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="border border-[#dbeafe] bg-[#f8fbff] rounded-2xl px-4 py-3 font-semibold outline-none focus:border-[#2563eb]"
                                                >

                                                    <option value="CLIENT">

                                                        CLIENT

                                                    </option>

                                                    <option value="ADMIN">

                                                        ADMIN

                                                    </option>

                                                </select>

                                            </div>

                                        </td>

                                        <td className="px-8 py-6">

                                            <button
                                                onClick={() =>
                                                    deleteUser(
                                                        user.id
                                                    )
                                                }
                                                className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-2xl font-bold shadow-lg transition-all"
                                            >

                                                <Trash2 size={18} />

                                                Supprimer

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                                </tbody>

                            </table>

                        </div>

                    )}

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