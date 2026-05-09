import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';

export default function AdminProducts({ products, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');

    const handleFilter = () => {
        router.get(route('admin.products.index'), { search, status }, { preserveState: true });
    };

    const statusColors = {
        pending: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        active: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        rejected: 'bg-red-500/20 text-red-300 border-red-500/30',
    };

    return (
        <DashboardLayout title="Manage Products">
            <Head title="Admin Products - CodeNest" />

            <GlassCard hover={false} className="p-6 mb-6">
                <div className="flex flex-wrap gap-3">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleFilter()}
                        placeholder="Search products..."
                        className="flex-1 min-w-[200px] bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500"
                    />
                    <select
                        value={status}
                        onChange={(e) => { setStatus(e.target.value); router.get(route('admin.products.index'), { search, status: e.target.value }, { preserveState: true }); }}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-gray-300 focus:ring-violet-500 focus:border-violet-500"
                    >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="active">Active</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
            </GlassCard>

            <GlassCard hover={false} className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Product</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Seller</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Price</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="text-right px-6 py-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.data.map((product) => (
                                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5">
                                    <td className="px-6 py-4">
                                        <p className="font-medium">{product.title}</p>
                                        <p className="text-xs text-gray-500">{product.category?.name}</p>
                                    </td>
                                    <td className="px-6 py-4 text-gray-400">{product.seller?.name}</td>
                                    <td className="px-6 py-4 text-emerald-400 font-medium">${product.price}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusColors[product.status]}`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            {product.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => router.post(route('admin.products.approve', product.id))}
                                                        className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs hover:bg-emerald-500/30 transition"
                                                    >
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => router.post(route('admin.products.reject', product.id))}
                                                        className="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 text-xs hover:bg-red-500/30 transition"
                                                    >
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                        </div>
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
