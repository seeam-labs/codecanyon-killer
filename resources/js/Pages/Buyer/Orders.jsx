import { Head, Link } from '@inertiajs/react';
import MarketplaceLayout from '@/Layouts/MarketplaceLayout';
import GlassCard from '@/Components/GlassCard';

export default function BuyerOrders({ orders }) {
    return (
        <MarketplaceLayout>
            <Head title="My Orders - CodeNest" />
            <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold mb-8">My Orders</h1>

                {orders.data.length > 0 ? (
                    <div className="space-y-4">
                        {orders.data.map((order) => (
                            <GlassCard key={order.id} hover={false} className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 flex items-center justify-center text-2xl">
                                            📦
                                        </div>
                                        <div>
                                            <Link href={route('products.show', order.product?.slug)} className="font-semibold hover:text-violet-300 transition">
                                                {order.product?.title}
                                            </Link>
                                            <p className="text-sm text-gray-500">{order.license?.name}</p>
                                            <p className="text-xs text-gray-600">
                                                Purchased {new Date(order.created_at).toLocaleDateString()} • TXN: {order.transaction_id}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-emerald-400">${order.total_amount}</p>
                                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-medium border border-emerald-500/30">
                                                {order.payment_status}
                                            </span>
                                        </div>
                                        {order.payment_status === 'completed' && (
                                            <a
                                                href={route('buyer.orders.download', order.id)}
                                                className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-sm font-medium transition flex items-center gap-2"
                                            >
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                                </svg>
                                                Download
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                ) : (
                    <GlassCard hover={false} className="p-12 text-center">
                        <svg className="h-16 w-16 mx-auto text-gray-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <p className="text-gray-500 text-lg">No orders yet</p>
                        <Link href={route('home')} className="inline-block mt-4 px-6 py-2 rounded-xl bg-violet-500/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30 transition text-sm font-medium">
                            Browse Products
                        </Link>
                    </GlassCard>
                )}
            </div>
        </MarketplaceLayout>
    );
}
