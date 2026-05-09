<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Withdrawal;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminWithdrawalController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Withdrawal::with('user');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        return Inertia::render('Admin/Withdrawals', [
            'withdrawals' => $query->latest()->paginate(15)->withQueryString(),
            'filters' => (object) $request->only(['status']),
        ]);
    }

    public function approve(Withdrawal $withdrawal): RedirectResponse
    {
        $withdrawal->update(['status' => 'approved']);
        return back()->with('success', 'Withdrawal approved.');
    }

    public function reject(Withdrawal $withdrawal): RedirectResponse
    {
        $user = $withdrawal->user;
        $user->increment('wallet_balance', $withdrawal->amount);
        $withdrawal->update(['status' => 'rejected']);
        return back()->with('success', 'Withdrawal rejected and balance restored.');
    }
}
