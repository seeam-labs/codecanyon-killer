import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import MarketplaceLayout from '@/Layouts/MarketplaceLayout';
import ProductCard from '@/Components/ProductCard';
import GlassCard from '@/Components/GlassCard';

export default function MarketplaceIndex({ products, categories, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [selectedCategory, setSelectedCategory] = useState(filters.category || '');
    const [sort, setSort] = useState(filters.sort || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('home'), { ...filters, search, category: selectedCategory, sort }, { preserveState: true });
    };

    const handleCategoryClick = (slug) => {
        const newCat = slug === selectedCategory ? '' : slug;
        setSelectedCategory(newCat);
        router.get(route('home'), { ...filters, search, category: newCat, sort }, { preserveState: true });
    };

    const handleSort = (newSort) => {
        setSort(newSort);
        router.get(route('home'), { ...filters, search, category: selectedCategory, sort: newSort }, { preserveState: true });
    };

    return (
        <MarketplaceLayout>
            <Head title="Marketplace - CodeNest" />

            {/* Hero */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-violet-600/10 via-transparent to-transparent" />
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
                <div className="absolute top-20 right-1/4 w-72 h-72 bg-fuchsia-600/20 rounded-full blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                        <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent">
                            Discover Premium
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                            Digital Products
                        </span>
                    </h1>
                    <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
                        The next-generation marketplace for developers. Lightning-fast, modern, and built for the future.
                    </p>

                    {/* Search bar */}
                    <form onSubmit={handleSearch} className="mt-10 max-w-2xl mx-auto">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl blur opacity-30" />
                            <div className="relative flex items-center bg-gray-900/90 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden">
                                <svg className="h-5 w-5 text-gray-500 ml-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search products, templates, plugins..."
                                    className="flex-1 bg-transparent border-0 text-white placeholder-gray-500 px-4 py-4 focus:ring-0 focus:outline-none"
                                />
                                <button type="submit" className="mr-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium text-sm transition">
                                    Search
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </section>

            {/* Main content */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-8">
                    <button
                        onClick={() => handleCategoryClick('')}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                            !selectedCategory
                                ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                                : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                        }`}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => handleCategoryClick(cat.slug)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                                selectedCategory === cat.slug
                                    ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                                    : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                            }`}
                        >
                            {cat.name}
                            <span className="ml-1.5 text-xs opacity-60">({cat.products_count})</span>
                        </button>
                    ))}
                </div>

                {/* Sort */}
                <div className="flex items-center justify-between mb-6">
                    <p className="text-sm text-gray-500">
                        {products.total} products found
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Sort by:</span>
                        <select
                            value={sort}
                            onChange={(e) => handleSort(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 px-3 py-1.5 focus:ring-violet-500 focus:border-violet-500"
                        >
                            <option value="">Popular</option>
                            <option value="newest">Newest</option>
                            <option value="price_low">Price: Low to High</option>
                            <option value="price_high">Price: High to Low</option>
                            <option value="rating">Top Rated</option>
                            <option value="downloads">Most Downloads</option>
                        </select>
                    </div>
                </div>

                {/* Products grid */}
                {products.data.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.data.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <GlassCard hover={false} className="p-12 text-center">
                        <p className="text-gray-500 text-lg">No products found.</p>
                        <p className="text-gray-600 text-sm mt-2">Try adjusting your search or filters.</p>
                    </GlassCard>
                )}

                {/* Pagination */}
                {products.last_page > 1 && (
                    <div className="flex justify-center gap-2 mt-10">
                        {products.links.map((link, i) => (
                            <button
                                key={i}
                                disabled={!link.url}
                                onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                className={`px-4 py-2 rounded-lg text-sm transition ${
                                    link.active
                                        ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                                        : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 disabled:opacity-30'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </MarketplaceLayout>
    );
}
