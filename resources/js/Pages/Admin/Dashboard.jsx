import { Head, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';
import StatCard from '@/Components/StatCard';

export default function AdminDashboard({ stats, recentOrders, pendingProducts }) {
    return (
        <DashboardLayout title="Admin Dashboard">
            <Head title="Admin Dashboard - CodeNest" />

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard label="Total Users" value={stats.totalUsers} icon="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" color="violet" />
                <StatCard label="Total Products" value={stats.totalProducts} icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" color="blue" />
                <StatCard label="Total Sales" value={stats.totalSales} icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" color="emerald" />
                <StatCard label="Platform Revenue" value={`$${Number(stats.totalRevenue).toFixed(2)}`} icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" color="amber" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pending Products */}
                <GlassCard hover={false} className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold">Pending Products</h2>
                        <span className="px-2 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-medium">{stats.pendingProducts} pending</span>
                    </div>
                    {pendingProducts.length > 0 ? (
                        <div className="space-y-3">
                            {pendingProducts.map((product) => (
                                <div key={product.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                                    <div>
                                        <p className="text-sm font-medium">{product.title}</p>
                                        <p className="text-xs text-gray-500">by {product.seller?.name}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => router.post(route('admin.products.approve', product.id))}
                                            className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-medium hover:bg-emerald-500/30 transition"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => router.post(route('admin.products.reject', product.id))}
                                            className="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 text-xs font-medium hover:bg-red-500/30 transition"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm">No pending products.</p>
                    )}
                </GlassCard>

                {/* Recent Orders */}
                <GlassCard hover={false} className="p-6">
                    <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
                    {recentOrders.length > 0 ? (
                        <div className="space-y-3">
                            {recentOrders.map((order) => (
                                <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                                    <div>
                                        <p className="text-sm font-medium">{order.product?.title}</p>
                                        <p className="text-xs text-gray-500">by {order.buyer?.name}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-emerald-400">${order.total_amount}</p>
                                        <p className="text-xs text-gray-500">Fee: ${order.platform_fee}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm">No orders yet.</p>
                    )}
                </GlassCard>
            </div>
        </DashboardLayout>
    );
}
