<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductFile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class SellerProductController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Seller/Products', [
            'products' => Auth::user()->products()
                ->with('category')
                ->withCount('orders')
                ->latest()
                ->paginate(10),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Seller/ProductCreate', [
            'categories' => Category::all(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:1',
            'category_id' => 'required|exists:categories,id',
            'demo_link' => 'nullable|url|max:255',
            'tags' => 'nullable|string',
            'product_file' => 'required|file|max:102400',
        ]);

        $slug = Str::slug($validated['title']);
        $existingSlug = Product::where('slug', $slug)->exists();
        if ($existingSlug) {
            $slug = $slug . '-' . Str::random(5);
        }

        $product = Product::create([
            'seller_id' => Auth::id(),
            'category_id' => $validated['category_id'],
            'title' => $validated['title'],
            'slug' => $slug,
            'description' => $validated['description'],
            'price' => $validated['price'],
            'demo_link' => $validated['demo_link'] ?? null,
            'tags' => $validated['tags'] ? json_encode(array_map('trim', explode(',', $validated['tags']))) : null,
            'status' => 'pending',
        ]);

        if ($request->hasFile('product_file')) {
            $file = $request->file('product_file');
            $path = $file->store('products/' . $product->slug, 'local');

            ProductFile::create([
                'product_id' => $product->id,
                'file_path' => $path,
                'file_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'version' => '1.0.0',
                'malware_status' => 'pending',
            ]);
        }

        return redirect()->route('seller.products.index')
            ->with('success', 'Product submitted for review.');
    }

    public function edit(Product $product): Response
    {
        if ($product->seller_id !== Auth::id()) {
            abort(403);
        }

        return Inertia::render('Seller/ProductEdit', [
            'product' => $product->load('files'),
            'categories' => Category::all(),
        ]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        if ($product->seller_id !== Auth::id()) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:1',
            'category_id' => 'required|exists:categories,id',
            'demo_link' => 'nullable|url|max:255',
            'tags' => 'nullable|string',
        ]);

        $product->update([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'price' => $validated['price'],
            'category_id' => $validated['category_id'],
            'demo_link' => $validated['demo_link'] ?? null,
            'tags' => $validated['tags'] ? json_encode(array_map('trim', explode(',', $validated['tags']))) : null,
        ]);

        return redirect()->route('seller.products.index')
            ->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        if ($product->seller_id !== Auth::id()) {
            abort(403);
        }

        $product->delete();

        return redirect()->route('seller.products.index')
            ->with('success', 'Product deleted.');
    }
}
