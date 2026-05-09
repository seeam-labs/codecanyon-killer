<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class SellerDashboardController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();
        $products = $user->products()->withCount('orders')->get();
        $totalSales = Order::whereIn('product_id', $products->pluck('id'))
            ->where('payment_status', 'completed')
            ->count();
        $totalEarnings = Order::whereIn('product_id', $products->pluck('id'))
            ->where('payment_status', 'completed')
            ->sum('seller_earning');
        $recentOrders = Order::whereIn('product_id', $products->pluck('id'))
            ->with(['buyer', 'product', 'license'])
            ->where('payment_status', 'completed')
            ->latest()
            ->take(10)
            ->get();

        return Inertia::render('Seller/Dashboard', [
            'stats' => [
                'totalProducts' => $products->count(),
                'activeProducts' => $products->where('status', 'active')->count(),
                'pendingProducts' => $products->where('status', 'pending')->count(),
                'totalSales' => $totalSales,
                'totalEarnings' => number_format($totalEarnings, 2),
                'walletBalance' => number_format($user->wallet_balance, 2),
            ],
            'recentOrders' => $recentOrders,
        ]);
    }
}
