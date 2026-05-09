import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';

export default function SellerProducts({ products }) {
    const statusColors = {
        pending: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        active: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        rejected: 'bg-red-500/20 text-red-300 border-red-500/30',
    };

    return (
        <DashboardLayout title="My Products">
            <Head title="My Products - CodeNest" />

            <div className="flex justify-end mb-6">
                <Link
                    href={route('seller.products.create')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-sm font-medium transition flex items-center gap-2"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Upload Product
                </Link>
            </div>

            <GlassCard hover={false} className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Product</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Category</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Price</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Sales</th>
                                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="text-right px-6 py-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.data.map((product) => (
                                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5">
                                    <td className="px-6 py-4 font-medium">{product.title}</td>
                                    <td className="px-6 py-4 text-gray-400">{product.category?.name}</td>
                                    <td className="px-6 py-4 text-emerald-400">${product.price}</td>
                                    <td className="px-6 py-4 text-gray-400">{product.orders_count}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border capitalize ${statusColors[product.status]}`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link
                                                href={route('seller.products.edit', product.id)}
                                                className="px-3 py-1 rounded-lg bg-white/5 text-gray-400 text-xs hover:bg-white/10 transition"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    if (confirm('Delete this product?')) {
                                                        router.delete(route('seller.products.destroy', product.id));
                                                    }
                                                }}
                                                className="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 text-xs hover:bg-red-500/30 transition"
                                            >
                                                Delete
                                            </button>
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
