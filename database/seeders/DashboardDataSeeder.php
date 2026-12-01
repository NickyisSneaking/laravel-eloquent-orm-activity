<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DashboardDataSeeder extends Seeder
{
    public function run(): void
    {
        $userIds = User::pluck('id');
        if ($userIds->isEmpty()) {
            $userIds = collect([User::factory()->create()->id]);
        }
        $productIds = Product::pluck('id');

        for ($i = 0; $i < 40; $i++) {
            $orderId = DB::table('orders')->insertGetId([
                'user_id'    => $userIds->random(),
                'date'       => now()->subDays(rand(0, 330))->toDateString(),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            foreach ($productIds->random(rand(1, 5)) as $productId) {
                DB::table('order_products')->insert([
                    'order_id'   => $orderId,
                    'product_id' => $productId,
                    'quantity'   => rand(1, 5),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }
}