import { Head, router } from '@inertiajs/react';
import MarketplaceLayout from '@/Layouts/MarketplaceLayout';
import GlassCard from '@/Components/GlassCard';

export default function CheckoutIndex({ items, total }) {
    const processCheckout = () => {
        router.post(route('checkout.process'));
    };

    return (
        <MarketplaceLayout>
            <Head title="Checkout - CodeNest" />
            <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold mb-8">Checkout</h1>

                <div className="space-y-4">
                    {/* Order Summary */}
                    <GlassCard hover={false} className="p-6">
                        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                        <div className="space-y-4">
                            {items.map((item) => (
                                <div key={item.id} className="flex items-center justify-between pb-4 border-b border-white/10 last:border-0 last:pb-0">
                                    <div>
                                        <p className="font-medium">{item.product.title}</p>
                                        <p className="text-sm text-gray-500">{item.license.name}</p>
                                    </div>
                                    <span className="font-bold text-emerald-400">${item.subtotal}</span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    {/* Payment Info */}
                    <GlassCard hover={false} className="p-6">
                        <h2 className="text-lg font-semibold mb-4">Payment</h2>
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                            <svg className="h-8 w-8 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-violet-300">Secure Checkout</p>
                                <p className="text-xs text-gray-500">Demo mode — payment is simulated</p>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Total & Pay */}
                    <GlassCard hover={false} className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <span className="text-xl font-semibold">Total</span>
                            <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">${total}</span>
                        </div>
                        <button
                            onClick={processCheckout}
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-lg transition flex items-center justify-center gap-2"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            Complete Purchase
                        </button>
                    </GlassCard>
                </div>
            </div>
        </MarketplaceLayout>
    );
}
