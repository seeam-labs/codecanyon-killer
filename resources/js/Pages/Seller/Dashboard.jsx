import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';
import StatCard from '@/Components/StatCard';

export default function SellerDashboard({ stats, recentOrders }) {
    return (
        <DashboardLayout title="Seller Dashboard">
            <Head title="Seller Dashboard - CodeNest" />

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                <StatCard label="Wallet Balance" value={`$${stats.walletBalance}`} icon="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" color="emerald" />
                <StatCard label="Total Earnings" value={`$${stats.totalEarnings}`} icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" color="amber" />
                <StatCard label="Total Sales" value={stats.totalSales} icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" color="violet" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <GlassCard hover={false} className="p-4 text-center">
                    <p className="text-2xl font-bold text-violet-300">{stats.totalProducts}</p>
                    <p className="text-xs text-gray-500 mt-1">Total Products</p>
                </GlassCard>
                <GlassCard hover={false} className="p-4 text-center">
                    <p className="text-2xl font-bold text-emerald-300">{stats.activeProducts}</p>
                    <p className="text-xs text-gray-500 mt-1">Active</p>
                </GlassCard>
                <GlassCard hover={false} className="p-4 text-center">
                    <p className="text-2xl font-bold text-amber-300">{stats.pendingProducts}</p>
                    <p className="text-xs text-gray-500 mt-1">Pending Review</p>
                </GlassCard>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-3 mb-8">
                <Link
                    href={route('seller.products.create')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-sm font-medium transition"
                >
                    Upload Product
                </Link>
                <Link
                    href={route('seller.withdrawals.index')}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-white/10 transition"
                >
                    Request Withdrawal
                </Link>
            </div>

            {/* Recent Orders */}
            <GlassCard hover={false} className="p-6">
                <h2 className="text-lg font-semibold mb-4">Recent Sales</h2>
                {recentOrders.length > 0 ? (
                    <div className="space-y-3">
                        {recentOrders.map((order) => (
                            <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                                <div>
                                    <p className="text-sm font-medium">{order.product?.title}</p>
                                    <p className="text-xs text-gray-500">{order.buyer?.name} • {order.license?.name}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-emerald-400">+${order.seller_earning}</p>
                                    <p className="text-xs text-gray-500">{new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 text-sm">No sales yet. Upload your first product!</p>
                )}
            </GlassCard>
        </DashboardLayout>
    );
}
