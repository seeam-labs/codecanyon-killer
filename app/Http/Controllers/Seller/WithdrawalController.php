<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\Withdrawal;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class WithdrawalController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Seller/Withdrawals', [
            'withdrawals' => Auth::user()->withdrawals()->latest()->paginate(10),
            'walletBalance' => Auth::user()->wallet_balance,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'amount' => 'required|numeric|min:10',
            'payment_method' => 'required|string|in:paypal,bank_transfer,stripe',
        ]);

        $user = Auth::user();

        if ($validated['amount'] > $user->wallet_balance) {
            return back()->withErrors(['amount' => 'Insufficient balance.']);
        }

        $user->decrement('wallet_balance', $validated['amount']);

        Withdrawal::create([
            'user_id' => $user->id,
            'amount' => $validated['amount'],
            'payment_method' => $validated['payment_method'],
            'status' => 'pending',
        ]);

        return back()->with('success', 'Withdrawal request submitted.');
    }
}
