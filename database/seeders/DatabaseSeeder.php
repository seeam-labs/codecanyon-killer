<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\License;
use App\Models\Product;
use App\Models\ProductFile;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create admin
        User::create([
            'name' => 'Admin',
            'email' => 'admin@codecanyon.dev',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'is_verified' => true,
        ]);

        // Create sellers
        $seller1 = User::create([
            'name' => 'John Developer',
            'email' => 'seller@codecanyon.dev',
            'password' => Hash::make('password'),
            'role' => 'seller',
            'is_verified' => true,
            'bio' => 'Full-stack developer with 10+ years of experience.',
            'wallet_balance' => 2500.00,
        ]);

        $seller2 = User::create([
            'name' => 'Sarah Coder',
            'email' => 'sarah@codecanyon.dev',
            'password' => Hash::make('password'),
            'role' => 'seller',
            'is_verified' => true,
            'bio' => 'UI/UX designer and frontend developer.',
            'wallet_balance' => 1800.00,
        ]);

        // Create buyer
        User::create([
            'name' => 'Mike Buyer',
            'email' => 'buyer@codecanyon.dev',
            'password' => Hash::make('password'),
            'role' => 'buyer',
        ]);

        // Create licenses
        License::insert([
            ['name' => 'Personal License', 'type' => 'personal', 'price_multiplier' => 1.00, 'description' => 'Use in a single end product which end users are not charged for.', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Commercial License', 'type' => 'commercial', 'price_multiplier' => 2.50, 'description' => 'Use in a single end product which end users can be charged for.', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Extended License', 'type' => 'extended', 'price_multiplier' => 5.00, 'description' => 'Use in unlimited end products and can be used in SaaS.', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'SaaS License', 'type' => 'saas', 'price_multiplier' => 10.00, 'description' => 'Use as a SaaS product with unlimited end users.', 'created_at' => now(), 'updated_at' => now()],
        ]);

        // Create categories
        $categories = [
            ['name' => 'PHP Scripts', 'slug' => 'php-scripts', 'icon' => 'code'],
            ['name' => 'JavaScript', 'slug' => 'javascript', 'icon' => 'terminal'],
            ['name' => 'Mobile Apps', 'slug' => 'mobile-apps', 'icon' => 'smartphone'],
            ['name' => 'WordPress Plugins', 'slug' => 'wordpress-plugins', 'icon' => 'puzzle'],
            ['name' => 'HTML Templates', 'slug' => 'html-templates', 'icon' => 'layout'],
            ['name' => 'React Components', 'slug' => 'react-components', 'icon' => 'component'],
            ['name' => 'Laravel Packages', 'slug' => 'laravel-packages', 'icon' => 'package'],
            ['name' => 'UI Kits', 'slug' => 'ui-kits', 'icon' => 'palette'],
        ];

        foreach ($categories as $cat) {
            Category::create($cat);
        }

        // Create sample products
        $products = [
            [
                'seller_id' => $seller1->id,
                'category_id' => 1,
                'title' => 'Advanced Laravel Admin Panel',
                'slug' => 'advanced-laravel-admin-panel',
                'description' => 'A powerful admin panel built with Laravel 11 and Tailwind CSS. Features include user management, role-based access control, analytics dashboard, and more.',
                'price' => 49.00,
                'status' => 'active',
                'demo_link' => 'https://demo.example.com/admin-panel',
                'tags' => json_encode(['laravel', 'admin', 'dashboard', 'tailwind']),
                'downloads_count' => 1250,
                'views_count' => 15000,
                'average_rating' => 4.80,
            ],
            [
                'seller_id' => $seller1->id,
                'category_id' => 2,
                'title' => 'Real-time Chat Application',
                'slug' => 'real-time-chat-application',
                'description' => 'Full-featured real-time chat application with WebSocket support, file sharing, group chats, and end-to-end encryption.',
                'price' => 35.00,
                'status' => 'active',
                'demo_link' => 'https://demo.example.com/chat',
                'tags' => json_encode(['chat', 'websocket', 'real-time', 'messaging']),
                'downloads_count' => 890,
                'views_count' => 12000,
                'average_rating' => 4.50,
            ],
            [
                'seller_id' => $seller2->id,
                'category_id' => 6,
                'title' => 'React Dashboard UI Kit',
                'slug' => 'react-dashboard-ui-kit',
                'description' => 'Modern React dashboard UI kit with 50+ components, dark mode support, and Tailwind CSS integration. Perfect for admin panels and SaaS apps.',
                'price' => 59.00,
                'status' => 'active',
                'demo_link' => 'https://demo.example.com/ui-kit',
                'tags' => json_encode(['react', 'ui-kit', 'dashboard', 'tailwind', 'dark-mode']),
                'downloads_count' => 2100,
                'views_count' => 25000,
                'average_rating' => 4.90,
            ],
            [
                'seller_id' => $seller2->id,
                'category_id' => 5,
                'title' => 'Glassmorphism Landing Page',
                'slug' => 'glassmorphism-landing-page',
                'description' => 'Beautiful glassmorphism landing page template with animations, responsive design, and modern aesthetics.',
                'price' => 25.00,
                'status' => 'active',
                'tags' => json_encode(['html', 'css', 'glassmorphism', 'landing-page']),
                'downloads_count' => 560,
                'views_count' => 8000,
                'average_rating' => 4.60,
            ],
            [
                'seller_id' => $seller1->id,
                'category_id' => 7,
                'title' => 'Laravel E-commerce Package',
                'slug' => 'laravel-ecommerce-package',
                'description' => 'Complete e-commerce solution for Laravel with payment processing, inventory management, and order tracking.',
                'price' => 79.00,
                'status' => 'active',
                'demo_link' => 'https://demo.example.com/ecommerce',
                'tags' => json_encode(['laravel', 'ecommerce', 'payment', 'shop']),
                'downloads_count' => 3200,
                'views_count' => 42000,
                'average_rating' => 4.70,
            ],
            [
                'seller_id' => $seller2->id,
                'category_id' => 3,
                'title' => 'Flutter Food Delivery App',
                'slug' => 'flutter-food-delivery-app',
                'description' => 'Complete food delivery application built with Flutter. Includes customer, restaurant, and driver apps.',
                'price' => 99.00,
                'status' => 'active',
                'demo_link' => 'https://demo.example.com/food-app',
                'tags' => json_encode(['flutter', 'mobile', 'food-delivery', 'dart']),
                'downloads_count' => 1800,
                'views_count' => 31000,
                'average_rating' => 4.40,
            ],
            [
                'seller_id' => $seller1->id,
                'category_id' => 4,
                'title' => 'WP SEO Optimizer Pro',
                'slug' => 'wp-seo-optimizer-pro',
                'description' => 'Advanced WordPress SEO plugin with AI-powered content optimization, schema markup, and performance analysis.',
                'price' => 39.00,
                'status' => 'active',
                'tags' => json_encode(['wordpress', 'seo', 'plugin', 'ai']),
                'downloads_count' => 4500,
                'views_count' => 55000,
                'average_rating' => 4.30,
            ],
            [
                'seller_id' => $seller1->id,
                'category_id' => 8,
                'title' => 'Neon Dark UI Kit',
                'slug' => 'neon-dark-ui-kit',
                'description' => 'Stunning neon-themed dark UI kit with 100+ components, glassmorphism effects, and gradient accents.',
                'price' => 45.00,
                'status' => 'active',
                'tags' => json_encode(['ui-kit', 'dark-theme', 'neon', 'glassmorphism']),
                'downloads_count' => 980,
                'views_count' => 14000,
                'average_rating' => 4.85,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }

        // Create product files
        foreach (Product::all() as $product) {
            ProductFile::create([
                'product_id' => $product->id,
                'file_path' => 'products/' . $product->slug . '/source-v1.0.0.zip',
                'file_name' => $product->slug . '-v1.0.0.zip',
                'file_size' => rand(1000000, 50000000),
                'version' => '1.0.0',
                'malware_status' => 'clean',
            ]);
        }

        // Create reviews
        $buyer = User::where('role', 'buyer')->first();
        foreach (Product::take(4)->get() as $product) {
            Review::create([
                'product_id' => $product->id,
                'buyer_id' => $buyer->id,
                'rating' => rand(4, 5),
                'comment' => 'Great product! Well documented and easy to customize.',
            ]);
        }
    }
}
