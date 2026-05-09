import { Link } from '@inertiajs/react';
import GlassCard from './GlassCard';

const categoryIcons = {
    code: '💻', terminal: '⚡', smartphone: '📱', puzzle: '🧩',
    layout: '🎨', component: '⚛️', package: '📦', palette: '🎯',
};

export default function ProductCard({ product }) {
    const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(product.average_rating));

    return (
        <Link href={route('products.show', product.slug)}>
            <GlassCard className="group overflow-hidden h-full flex flex-col">
                {/* Thumbnail */}
                <div className="relative h-48 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 flex items-center justify-center overflow-hidden">
                    <div className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-500">
                        {categoryIcons[product.category?.icon] || '📦'}
                    </div>
                    {product.status === 'active' && product.average_rating >= 4.5 && (
                        <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-amber-500/20 backdrop-blur-sm border border-amber-500/30 text-amber-300 text-xs font-medium">
                            ⭐ Top Rated
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                        {product.category && (
                            <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-xs font-medium border border-violet-500/20">
                                {product.category.name}
                            </span>
                        )}
                    </div>

                    <h3 className="text-base font-semibold text-white group-hover:text-violet-300 transition line-clamp-2 mb-2">
                        {product.title}
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
                        {product.description}
                    </p>

                    <div className="flex items-center gap-1 mb-3">
                        {stars.map((filled, i) => (
                            <svg key={i} className={`h-4 w-4 ${filled ? 'text-amber-400' : 'text-gray-700'}`} fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                        <span className="text-xs text-gray-500 ml-1">({product.average_rating})</span>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span>{product.downloads_count?.toLocaleString()} sales</span>
                        </div>
                        <span className="text-lg font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                            ${product.price}
                        </span>
                    </div>

                    {product.seller && (
                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
                            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold">
                                {product.seller.name.charAt(0)}
                            </div>
                            <span className="text-xs text-gray-500">{product.seller.name}</span>
                            {product.seller.is_verified && (
                                <svg className="h-3.5 w-3.5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            )}
                        </div>
                    )}
                </div>
            </GlassCard>
        </Link>
    );
}
