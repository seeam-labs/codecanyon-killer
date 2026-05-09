import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import GlassCard from '@/Components/GlassCard';

export default function ProductEdit({ product, categories }) {
    const { data, setData, put, processing, errors } = useForm({
        title: product.title,
        description: product.description || '',
        price: product.price,
        category_id: product.category_id || '',
        demo_link: product.demo_link || '',
        tags: product.tags ? product.tags.join(', ') : '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('seller.products.update', product.id));
    };

    return (
        <DashboardLayout title="Edit Product">
            <Head title={`Edit ${product.title} - CodeNest`} />

            <form onSubmit={handleSubmit} className="max-w-2xl">
                <GlassCard hover={false} className="p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Product Title</label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-violet-500 focus:border-violet-500"
                        />
                        {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                        <select
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-300 focus:ring-violet-500 focus:border-violet-500"
                        >
                            <option value="">Select category</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                        {errors.category_id && <p className="text-red-400 text-xs mt-1">{errors.category_id}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-violet-500 focus:border-violet-500 resize-none"
                            rows={5}
                        />
                        {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Price (USD)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="1"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-violet-500 focus:border-violet-500"
                            />
                            {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Demo Link</label>
                            <input
                                type="url"
                                value={data.demo_link}
                                onChange={(e) => setData('demo_link', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-violet-500 focus:border-violet-500"
                            />
                            {errors.demo_link && <p className="text-red-400 text-xs mt-1">{errors.demo_link}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
                        <input
                            type="text"
                            value={data.tags}
                            onChange={(e) => setData('tags', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-violet-500 focus:border-violet-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium transition disabled:opacity-50"
                    >
                        {processing ? 'Saving...' : 'Update Product'}
                    </button>
                </GlassCard>
            </form>
        </DashboardLayout>
    );
}
