<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminProductController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Product::with(['seller', 'category']);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        return Inertia::render('Admin/Products', [
            'products' => $query->latest()->paginate(15)->withQueryString(),
            'filters' => (object) $request->only(['status', 'search']),
        ]);
    }

    public function approve(Product $product): RedirectResponse
    {
        $product->update(['status' => 'active']);
        return back()->with('success', 'Product approved successfully.');
    }

    public function reject(Product $product): RedirectResponse
    {
        $product->update(['status' => 'rejected']);
        return back()->with('success', 'Product rejected.');
    }
}
