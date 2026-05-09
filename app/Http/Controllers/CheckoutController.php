<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    private const PLATFORM_FEE_PERCENT = 30;

    public function index(): Response
    {
        $cartItems = Auth::user()->cartItems()
            ->with(['product.seller', 'license'])
            ->get();

        if ($cartItems->isEmpty()) {
            return Inertia::render('Cart/Index', [
                'cartItems' => [],
                'total' => '0.00',
                'licenses' => \App\Models\License::all(),
            ]);
        }

        $items = $cartItems->map(function ($item) {
            return [
                'id' => $item->id,
                'product' => $item->product,
                'license' => $item->license,
                'subtotal' => number_format($item->product->price * $item->license->price_multiplier, 2),
            ];
        });

        $total = $cartItems->sum(function ($item) {
            return $item->product->price * $item->license->price_multiplier;
        });

        return Inertia::render('Checkout/Index', [
            'items' => $items,
            'total' => number_format($total, 2),
        ]);
    }

    public function process(Request $request): RedirectResponse
    {
        $user = Auth::user();
        $cartItems = $user->cartItems()->with(['product', 'license'])->get();

        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')
                ->withErrors(['cart' => 'Your cart is empty.']);
        }

        DB::transaction(function () use ($cartItems, $user) {
            foreach ($cartItems as $item) {
                $totalAmount = $item->product->price * $item->license->price_multiplier;
                $platformFee = $totalAmount * (self::PLATFORM_FEE_PERCENT / 100);
                $sellerEarning = $totalAmount - $platformFee;

                $order = Order::create([
                    'buyer_id' => $user->id,
                    'product_id' => $item->product_id,
                    'license_id' => $item->license_id,
                    'total_amount' => $totalAmount,
                    'platform_fee' => $platformFee,
                    'seller_earning' => $sellerEarning,
                    'payment_status' => 'completed',
                    'payment_method' => 'wallet',
                    'transaction_id' => 'TXN-' . strtoupper(Str::random(12)),
                    'download_token' => Str::random(64),
                    'download_expires_at' => now()->addDays(30),
                ]);

                $seller = User::find($item->product->seller_id);
                $seller->increment('wallet_balance', $sellerEarning);

                $item->product->increment('downloads_count');
            }

            $user->cartItems()->delete();
        });

        return redirect()->route('buyer.orders')
            ->with('success', 'Purchase completed successfully!');
    }
}
