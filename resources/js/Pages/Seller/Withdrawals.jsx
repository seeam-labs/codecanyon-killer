import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';

export default function SellerWithdrawals({ withdrawals, walletBalance }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        amount: '',
        payment_method: 'paypal',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('seller.withdrawals.store'), {
            onSuccess: () => reset(),
        });
    };

    const statusColors = {
        pending: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        approved: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        rejected: 'bg-red-500/20 text-red-300 border-red-500/30',
        completed: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    };

    return (
        <DashboardLayout title="Withdrawals">
            <Head title="Withdrawals - CodeNest" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Withdrawal Form */}
                <div>
                    <GlassCard hover={false} className="p-6">
                        <div className="text-center mb-6">
                            <p className="text-sm text-gray-400">Available Balance</p>
                            <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                                ${Number(walletBalance).toFixed(2)}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Amount (min $10)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="10"
                                    max={walletBalance}
                                    value={data.amount}
                                    onChange={(e) => setData('amount', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-violet-500 focus:border-violet-500"
                                    placeholder="100.00"
                                />
                                {errors.amount && <p className="text-red-400 text-xs mt-1">{errors.amount}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Payment Method</label>
                                <select
                                    value={data.payment_method}
                                    onChange={(e) => setData('payment_method', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-300 focus:ring-violet-500 focus:border-violet-500"
                                >
                                    <option value="paypal">PayPal</option>
                                    <option value="bank_transfer">Bank Transfer</option>
                                    <option value="stripe">Stripe</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium transition disabled:opacity-50"
                            >
                                {processing ? 'Submitting...' : 'Request Withdrawal'}
                            </button>
                        </form>
                    </GlassCard>
                </div>

                {/* Withdrawal History */}
                <div className="lg:col-span-2">
                    <GlassCard hover={false} className="overflow-hidden">
                        <div className="px-6 py-4 border-b border-white/10">
                            <h2 className="font-semibold">Withdrawal History</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Amount</th>
                                        <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Method</th>
                                        <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {withdrawals.data.length > 0 ? (
                                        withdrawals.data.map((w) => (
                                            <tr key={w.id} className="border-b border-white/5 hover:bg-white/5">
                                                <td className="px-6 py-3 text-emerald-400 font-medium">${Number(w.amount).toFixed(2)}</td>
                                                <td className="px-6 py-3 text-gray-400 capitalize">{w.payment_method}</td>
                                                <td className="px-6 py-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium border capitalize ${statusColors[w.status]}`}>
                                                        {w.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-3 text-gray-500">{new Date(w.created_at).toLocaleDateString()}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No withdrawal history.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </DashboardLayout>
    );
}
