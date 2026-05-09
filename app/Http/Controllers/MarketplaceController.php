<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MarketplaceController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Product::where('status', 'active')
            ->with(['seller', 'category']);

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        if ($request->filled('sort')) {
            match ($request->sort) {
                'price_low' => $query->orderBy('price', 'asc'),
                'price_high' => $query->orderBy('price', 'desc'),
                'rating' => $query->orderBy('average_rating', 'desc'),
                'downloads' => $query->orderBy('downloads_count', 'desc'),
                'newest' => $query->orderBy('created_at', 'desc'),
                default => $query->orderBy('downloads_count', 'desc'),
            };
        } else {
            $query->orderBy('downloads_count', 'desc');
        }

        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        return Inertia::render('Marketplace/Index', [
            'products' => $query->paginate(12)->withQueryString(),
            'categories' => Category::withCount('products')->get(),
            'filters' => (object) $request->only(['search', 'category', 'sort', 'min_price', 'max_price']),
        ]);
    }

    public function show(string $slug): Response
    {
        $product = Product::where('slug', $slug)
            ->where('status', 'active')
            ->with(['seller', 'category', 'files', 'reviews.buyer'])
            ->firstOrFail();

        $product->increment('views_count');

        $relatedProducts = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('status', 'active')
            ->with('seller')
            ->limit(4)
            ->get();

        $licenses = \App\Models\License::all();

        return Inertia::render('Marketplace/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
            'licenses' => $licenses,
        ]);
    }
}
