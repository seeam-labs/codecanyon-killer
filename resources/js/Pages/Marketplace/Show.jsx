import { Head, useForm, usePage, router } from '@inertiajs/react';
import { useState } from 'react';
import MarketplaceLayout from '@/Layouts/MarketplaceLayout';
import GlassCard from '@/Components/GlassCard';
import ProductCard from '@/Components/ProductCard';

export default function ProductShow({ product, relatedProducts, licenses }) {
    const { auth } = usePage().props;
    const [selectedLicense, setSelectedLicense] = useState(licenses[0]?.id);
    const [showDemo, setShowDemo] = useState(false);
    const selectedLicenseObj = licenses.find(l => l.id === selectedLicense);
    const totalPrice = selectedLicenseObj ? (product.price * selectedLicenseObj.price_multiplier).toFixed(2) : product.price;

    const cartForm = useForm({ product_id: product.id, license_id: selectedLicense });
    const reviewForm = useForm({ rating: 5, comment: '' });

    const addToCart = () => {
        cartForm.setData('license_id', selectedLicense);
        cartForm.post(route('cart.store'), { preserveScroll: true });
    };

    const submitReview = (e) => {
        e.preventDefault();
        reviewForm.post(route('reviews.store', product.id), { preserveScroll: true });
    };

    const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(product.average_rating));

    return (
        <MarketplaceLayout>
            <Head title={`${product.title} - CodeNest`} />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Product Header */}
                        <GlassCard hover={false} className="p-8">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    {product.category && (
                                        <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-medium border border-violet-500/20">
                                            {product.category.name}
                                        </span>
                                    )}
                                    <h1 className="text-3xl font-bold mt-3">{product.title}</h1>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 text-sm text-gray-400">
                                <div className="flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-sm font-bold">
                                        {product.seller?.name?.charAt(0)}
                                    </div>
                                    <span>{product.seller?.name}</span>
                                    {product.seller?.is_verified && (
                                        <svg className="h-4 w-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                </div>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                    {stars.map((filled, i) => (
                                        <svg key={i} className={`h-4 w-4 ${filled ? 'text-amber-400' : 'text-gray-700'}`} fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                    <span className="ml-1">({product.average_rating})</span>
                                </div>
                                <span>•</span>
                                <span>{product.downloads_count?.toLocaleString()} sales</span>
                                <span>•</span>
                                <span>{product.views_count?.toLocaleString()} views</span>
                            </div>
                        </GlassCard>

                        {/* Live Demo Button */}
                        {product.demo_link && (
                            <button
                                onClick={() => setShowDemo(true)}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 text-violet-300 font-medium hover:from-violet-600/30 hover:to-fuchsia-600/30 transition flex items-center justify-center gap-2"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                Live Preview
                            </button>
                        )}

                        {/* Description */}
                        <GlassCard hover={false} className="p-8">
                            <h2 className="text-xl font-semibold mb-4">Description</h2>
                            <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed">
                                {product.description}
                            </div>

                            {product.tags && product.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-white/10">
                                    {product.tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs border border-white/10">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </GlassCard>

                        {/* Reviews */}
                        <GlassCard hover={false} className="p-8">
                            <h2 className="text-xl font-semibold mb-6">Reviews ({product.reviews?.length || 0})</h2>

                            {product.reviews?.length > 0 ? (
                                <div className="space-y-6">
                                    {product.reviews.map((review) => (
                                        <div key={review.id} className="flex gap-4 pb-6 border-b border-white/10 last:border-0 last:pb-0">
                                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                                {review.buyer?.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium text-sm">{review.buyer?.name}</span>
                                                    <div className="flex items-center gap-0.5">
                                                        {Array.from({ length: 5 }, (_, i) => (
                                                            <svg key={i} className={`h-3.5 w-3.5 ${i < review.rating ? 'text-amber-400' : 'text-gray-700'}`} fill="currentColor" viewBox="0 0 20 20">
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-400 mt-1">{review.comment}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500">No reviews yet.</p>
                            )}

                            {auth.user && (
                                <form onSubmit={submitReview} className="mt-8 pt-6 border-t border-white/10">
                                    <h3 className="text-sm font-semibold mb-4">Leave a Review</h3>
                                    <div className="flex items-center gap-2 mb-4">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => reviewForm.setData('rating', star)}
                                                className="focus:outline-none"
                                            >
                                                <svg className={`h-6 w-6 ${star <= reviewForm.data.rating ? 'text-amber-400' : 'text-gray-700'} hover:text-amber-300 transition`} fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            </button>
                                        ))}
                                    </div>
                                    <textarea
                                        value={reviewForm.data.comment}
                                        onChange={(e) => reviewForm.setData('comment', e.target.value)}
                                        placeholder="Share your experience..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500 resize-none"
                                        rows={3}
                                    />
                                    <button type="submit" disabled={reviewForm.processing} className="mt-3 px-6 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-medium hover:from-violet-500 hover:to-fuchsia-500 transition disabled:opacity-50">
                                        Submit Review
                                    </button>
                                </form>
                            )}
                        </GlassCard>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Purchase Card */}
                        <div className="sticky top-24">
                            <GlassCard hover={false} className="p-6">
                                <div className="text-center mb-6">
                                    <span className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                                        ${totalPrice}
                                    </span>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Select License</label>
                                    {licenses.map((license) => (
                                        <label
                                            key={license.id}
                                            className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition ${
                                                selectedLicense === license.id
                                                    ? 'bg-violet-500/20 border border-violet-500/30'
                                                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="radio"
                                                    name="license"
                                                    value={license.id}
                                                    checked={selectedLicense === license.id}
                                                    onChange={() => setSelectedLicense(license.id)}
                                                    className="text-violet-500 focus:ring-violet-500 bg-white/10 border-white/20"
                                                />
                                                <div>
                                                    <span className="text-sm font-medium">{license.name}</span>
                                                    <p className="text-xs text-gray-500">{license.description}</p>
                                                </div>
                                            </div>
                                            <span className="text-sm font-bold text-emerald-400">
                                                ${(product.price * license.price_multiplier).toFixed(2)}
                                            </span>
                                        </label>
                                    ))}
                                </div>

                                {auth.user ? (
                                    <button
                                        onClick={addToCart}
                                        disabled={cartForm.processing}
                                        className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium transition disabled:opacity-50 flex items-center justify-center gap-2"
                                    >
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                                        </svg>
                                        Add to Cart
                                    </button>
                                ) : (
                                    <a href={route('login')} className="block w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium transition text-center">
                                        Sign in to Purchase
                                    </a>
                                )}

                                <div className="mt-4 space-y-2 text-xs text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Quality checked by our team
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Future updates included
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Secure download via signed URLs
                                    </div>
                                </div>
                            </GlassCard>

                            {/* Product Info */}
                            <GlassCard hover={false} className="p-6 mt-6">
                                <h3 className="text-sm font-semibold mb-4">Product Info</h3>
                                <div className="space-y-3 text-sm">
                                    {product.files?.length > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Version</span>
                                            <span>{product.files[0].version}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Created</span>
                                        <span>{new Date(product.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Last Updated</span>
                                        <span>{new Date(product.updated_at).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </GlassCard>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-16">
                        <h2 className="text-2xl font-bold mb-8">Related Products</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Live Demo Modal (Glassmorphism) */}
            {showDemo && product.demo_link && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowDemo(false)} />
                    <div className="relative w-full max-w-6xl h-[80vh] rounded-2xl bg-gray-900/90 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-gray-900/50">
                            <div className="flex items-center gap-3">
                                <div className="flex gap-1.5">
                                    <div className="h-3 w-3 rounded-full bg-red-500/80" />
                                    <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                                    <div className="h-3 w-3 rounded-full bg-green-500/80" />
                                </div>
                                <span className="text-xs text-gray-500 font-mono">{product.demo_link}</span>
                            </div>
                            <button onClick={() => setShowDemo(false)} className="text-gray-400 hover:text-white transition">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <iframe
                            src={product.demo_link}
                            className="w-full h-full"
                            title="Live Demo"
                            sandbox="allow-scripts allow-same-origin"
                        />
                    </div>
                </div>
            )}
        </MarketplaceLayout>
    );
}
