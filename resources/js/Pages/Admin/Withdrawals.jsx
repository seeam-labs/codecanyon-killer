import { Head, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';

export default function AdminWithdrawals({ withdrawals, filters }) {
    const statusColors = {
        pending: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        approved: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        rejected: 'bg-red-500/20 text-red-300 border-red-500/30',
        completed: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    };

    return (
        <DashboardLayout title="Manage Withdrawals">
            <Head title="Admin Withdrawals - CodeNest" />

            <GlassCard hover={false} className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">User</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Amount</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Method</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Date</th>
                                <th className="text-right px-6 py-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {withdrawals.data.map((w) => (
                                <tr key={w.id} className="border-b border-white/5 hover:bg-white/5">
                                    <td className="px-6 py-4 font-medium">{w.user?.name}</td>
                                    <td className="px-6 py-4 text-emerald-400 font-medium">${Number(w.amount).toFixed(2)}</td>
                                    <td className="px-6 py-4 text-gray-400 capitalize">{w.payment_method}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border capitalize ${statusColors[w.status]}`}>
                                            {w.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{new Date(w.created_at).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-right">
                                        {w.status === 'pending' && (
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => router.post(route('admin.withdrawals.approve', w.id))}
                                                    className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs hover:bg-emerald-500/30 transition"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => router.post(route('admin.withdrawals.reject', w.id))}
                                                    className="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 text-xs hover:bg-red-500/30 transition"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        )}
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
