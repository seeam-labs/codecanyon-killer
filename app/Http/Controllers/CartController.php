<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\License;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(): Response
    {
        $cartItems = Auth::user()->cartItems()
            ->with(['product.seller', 'license'])
            ->get();

        $total = $cartItems->sum(function ($item) {
            return $item->product->price * $item->license->price_multiplier;
        });

        return Inertia::render('Cart/Index', [
            'cartItems' => $cartItems,
            'total' => number_format($total, 2),
            'licenses' => License::all(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'license_id' => 'required|exists:licenses,id',
        ]);

        $product = Product::findOrFail($validated['product_id']);

        if ($product->seller_id === Auth::id()) {
            return back()->withErrors(['product_id' => 'You cannot purchase your own product.']);
        }

        $existing = CartItem::where('user_id', Auth::id())
            ->where('product_id', $validated['product_id'])
            ->first();

        if ($existing) {
            $existing->update(['license_id' => $validated['license_id']]);
        } else {
            CartItem::create([
                'user_id' => Auth::id(),
                'product_id' => $validated['product_id'],
                'license_id' => $validated['license_id'],
            ]);
        }

        return back()->with('success', 'Added to cart.');
    }

    public function destroy(CartItem $cartItem): RedirectResponse
    {
        if ($cartItem->user_id !== Auth::id()) {
            abort(403);
        }

        $cartItem->delete();
        return back()->with('success', 'Removed from cart.');
    }
}
