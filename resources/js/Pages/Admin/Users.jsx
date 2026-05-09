import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';

export default function AdminUsers({ users, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [role, setRole] = useState(filters.role || '');

    const roleColors = {
        admin: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
        seller: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        buyer: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    };

    return (
        <DashboardLayout title="Manage Users">
            <Head title="Admin Users - CodeNest" />

            <GlassCard hover={false} className="p-6 mb-6">
                <div className="flex flex-wrap gap-3">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && router.get(route('admin.users.index'), { search, role }, { preserveState: true })}
                        placeholder="Search users..."
                        className="flex-1 min-w-[200px] bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500"
                    />
                    <select
                        value={role}
                        onChange={(e) => { setRole(e.target.value); router.get(route('admin.users.index'), { search, role: e.target.value }, { preserveState: true }); }}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-gray-300 focus:ring-violet-500 focus:border-violet-500"
                    >
                        <option value="">All Roles</option>
                        <option value="admin">Admin</option>
                        <option value="seller">Seller</option>
                        <option value="buyer">Buyer</option>
                    </select>
                </div>
            </GlassCard>

            <GlassCard hover={false} className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">User</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Role</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Balance</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Verified</th>
                                <th className="text-right px-6 py-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.map((user) => (
                                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-medium">{user.name}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border capitalize ${roleColors[user.role]}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-emerald-400">${Number(user.wallet_balance).toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        {user.is_verified ? (
                                            <svg className="h-5 w-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        ) : (
                                            <span className="text-gray-600">—</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => router.post(route('admin.users.toggle-verification', user.id))}
                                            className={`px-3 py-1 rounded-lg text-xs transition ${
                                                user.is_verified
                                                    ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30'
                                                    : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                                            }`}
                                        >
                                            {user.is_verified ? 'Unverify' : 'Verify'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </GlassCard>
        </DashboardLayout>
    );
}
