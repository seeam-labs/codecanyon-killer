import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function MarketplaceLayout({ children }) {
    const { auth, cartCount, flash } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-950 text-white">
            {/* Flash Messages */}
            {flash?.success && (
                <div className="fixed top-4 right-4 z-50 bg-emerald-500/20 backdrop-blur-xl border border-emerald-500/30 text-emerald-300 px-6 py-3 rounded-xl shadow-2xl animate-fade-in">
                    {flash.success}
                </div>
            )}

            {/* Navbar */}
            <nav className="sticky top-0 z-40 border-b border-white/10 bg-gray-950/80 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <div className="flex items-center gap-8">
                            <Link href={route('home')} className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                                    CodeNest
                                </span>
                            </Link>
                            <div className="hidden md:flex items-center gap-6">
                                <Link href={route('home')} className="text-sm text-gray-400 hover:text-white transition">
                                    Marketplace
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {auth.user ? (
                                <>
                                    <Link href={route('cart.index')} className="relative p-2 text-gray-400 hover:text-white transition">
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                                        </svg>
                                        {cartCount > 0 && (
                                            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-violet-500 text-xs flex items-center justify-center font-bold">
                                                {cartCount}
                                            </span>
                                        )}
                                    </Link>

                                    <div className="relative group">
                                        <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition">
                                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm">
                                                {auth.user.name.charAt(0)}
                                            </div>
                                            <span className="hidden sm:block">{auth.user.name}</span>
                                        </button>
                                        <div className="absolute right-0 mt-2 w-56 rounded-xl bg-gray-900/95 backdrop-blur-xl border border-white/10 shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                            {auth.user.role === 'admin' && (
                                                <Link href={route('admin.dashboard')} className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">
                                                    Admin Dashboard
                                                </Link>
                                            )}
                                            {auth.user.role === 'seller' && (
                                                <Link href={route('seller.dashboard')} className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">
                                                    Seller Dashboard
                                                </Link>
                                            )}
                                            <Link href={route('buyer.orders')} className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">
                                                My Orders
                                            </Link>
                                            <Link href={route('profile.edit')} className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">
                                                Profile
                                            </Link>
                                            <div className="border-t border-white/10 my-1" />
                                            <Link href={route('logout')} method="post" as="button" className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5">
                                                Log Out
                                            </Link>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link href={route('login')} className="text-sm text-gray-400 hover:text-white transition">
                                        Sign In
                                    </Link>
                                    <Link href={route('register')} className="text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium transition">
                                        Get Started
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main content */}
            <main>{children}</main>

            {/* Footer */}
            <footer className="border-t border-white/10 bg-gray-950 mt-20">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                                    CodeNest
                                </span>
                            </div>
                            <p className="text-sm text-gray-500">
                                The next-generation digital marketplace for developers.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-4">Marketplace</h4>
                            <div className="space-y-2">
                                <Link href={route('home')} className="block text-sm text-gray-500 hover:text-gray-300">Browse Products</Link>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-4">For Sellers</h4>
                            <div className="space-y-2">
                                <Link href={route('register')} className="block text-sm text-gray-500 hover:text-gray-300">Become a Seller</Link>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-4">Support</h4>
                            <div className="space-y-2">
                                <span className="block text-sm text-gray-500">help@codenest.dev</span>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-white/10 mt-8 pt-8 text-center">
                        <p className="text-sm text-gray-600">&copy; {new Date().getFullYear()} CodeNest. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
