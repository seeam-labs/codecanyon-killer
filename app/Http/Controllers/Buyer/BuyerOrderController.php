<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BuyerOrderController extends Controller
{
    public function index(): Response
    {
        $orders = Order::where('buyer_id', Auth::id())
            ->with(['product.seller', 'license'])
            ->latest()
            ->paginate(10);

        return Inertia::render('Buyer/Orders', [
            'orders' => $orders,
        ]);
    }

    public function download(Order $order): StreamedResponse|RedirectResponse
    {
        if ($order->buyer_id !== Auth::id()) {
            abort(403);
        }

        if ($order->payment_status !== 'completed') {
            return back()->withErrors(['download' => 'Payment not completed.']);
        }

        $productFile = $order->product->files()->latest()->first();

        if (!$productFile) {
            return back()->withErrors(['download' => 'File not available.']);
        }

        $filePath = storage_path('app/' . $productFile->file_path);

        if (!file_exists($filePath)) {
            return back()->withErrors(['download' => 'File not found on server.']);
        }

        return response()->streamDownload(function () use ($filePath) {
            readfile($filePath);
        }, $productFile->file_name);
    }
}
