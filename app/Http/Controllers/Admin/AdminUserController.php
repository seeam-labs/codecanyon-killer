<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminUserController extends Controller
{
    public function index(Request $request): Response
    {
        $query = User::query();

        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%");
            });
        }

        return Inertia::render('Admin/Users', [
            'users' => $query->latest()->paginate(15)->withQueryString(),
            'filters' => (object) $request->only(['role', 'search']),
        ]);
    }

    public function toggleVerification(User $user): RedirectResponse
    {
        $user->update(['is_verified' => !$user->is_verified]);
        return back()->with('success', 'User verification status updated.');
    }
}
