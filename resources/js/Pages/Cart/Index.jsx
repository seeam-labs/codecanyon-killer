import { Head, Link, router } from '@inertiajs/react';
import MarketplaceLayout from '@/Layouts/MarketplaceLayout';
import GlassCard from '@/Components/GlassCard';

export default function CartIndex({ cartItems, total }) {
    const removeItem = (id) => {
        router.delete(route('cart.destroy', id), { preserveScroll: true });
    };

    return (
        <MarketplaceLayout>
            <Head title="Cart - CodeNest" />
            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

                {cartItems.length > 0 ? (
                    <div className="space-y-4">
                        {cartItems.map((item) => (
                            <GlassCard key={item.id} hover={false} className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 flex items-center justify-center text-2xl">
                                            📦
                                        </div>
                                        <div>
                                            <Link href={route('products.show', item.product?.slug)} className="font-semibold hover:text-violet-300 transition">
                                                {item.product?.title}
                                            </Link>
                                            <p className="text-sm text-gray-500">{item.license?.name}</p>
                                            <p className="text-xs text-gray-600">by {item.product?.seller?.name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className="text-lg font-bold text-emerald-400">
                                            ${(item.product?.price * item.license?.price_multiplier).toFixed(2)}
                                        </span>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-gray-500 hover:text-red-400 transition"
                                        >
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </GlassCard>
                        ))}

                        <GlassCard hover={false} className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-lg font-semibold">Total</span>
                                <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">${total}</span>
                            </div>
                            <Link
                                href={route('checkout.index')}
                                className="block w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium transition text-center"
                            >
                                Proceed to Checkout
                            </Link>
                        </GlassCard>
                    </div>
                ) : (
                    <GlassCard hover={false} className="p-12 text-center">
                        <svg className="h-16 w-16 mx-auto text-gray-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                        </svg>
                        <p className="text-gray-500 text-lg">Your cart is empty</p>
                        <Link href={route('home')} className="inline-block mt-4 px-6 py-2 rounded-xl bg-violet-500/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30 transition text-sm font-medium">
                            Browse Products
                        </Link>
                    </GlassCard>
                )}
            </div>
        </MarketplaceLayout>
    );
}
