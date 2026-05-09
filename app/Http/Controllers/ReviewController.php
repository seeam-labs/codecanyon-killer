<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{
    public function store(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $hasPurchased = Order::where('buyer_id', Auth::id())
            ->where('product_id', $product->id)
            ->where('payment_status', 'completed')
            ->exists();

        if (!$hasPurchased) {
            return back()->withErrors(['review' => 'You must purchase this product to leave a review.']);
        }

        $existingReview = Review::where('product_id', $product->id)
            ->where('buyer_id', Auth::id())
            ->first();

        if ($existingReview) {
            $existingReview->update($validated);
        } else {
            Review::create([
                'product_id' => $product->id,
                'buyer_id' => Auth::id(),
                'rating' => $validated['rating'],
                'comment' => $validated['comment'],
            ]);
        }

        $product->updateAverageRating();

        return back()->with('success', 'Review submitted.');
    }
}
