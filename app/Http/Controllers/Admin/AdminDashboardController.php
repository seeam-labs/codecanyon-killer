<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Models\Withdrawal;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalUsers' => User::count(),
                'totalSellers' => User::where('role', 'seller')->count(),
                'totalBuyers' => User::where('role', 'buyer')->count(),
                'totalProducts' => Product::count(),
                'pendingProducts' => Product::where('status', 'pending')->count(),
                'activeProducts' => Product::where('status', 'active')->count(),
                'totalRevenue' => Order::where('payment_status', 'completed')->sum('platform_fee'),
                'totalSales' => Order::where('payment_status', 'completed')->count(),
                'pendingWithdrawals' => Withdrawal::where('status', 'pending')->count(),
            ],
            'recentOrders' => Order::with(['buyer', 'product'])
                ->where('payment_status', 'completed')
                ->latest()
                ->take(10)
                ->get(),
            'pendingProducts' => Product::with('seller')
                ->where('status', 'pending')
                ->latest()
                ->take(10)
                ->get(),
        ]);
    }
}
