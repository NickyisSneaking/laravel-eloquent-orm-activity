<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    private function bars($rows, $labelKey, $valueKey)
    {
        return $rows->map(fn ($r) => [
            'label' => $r->{$labelKey},
            'value' => (float) $r->{$valueKey},
        ])->values();
    }

    public function index()
    {
        $label = "COALESCE(categories.name, 'Uncategorized')";
        $sold  = 'order_products.quantity * products.price';

        $sales  = (float) Product::query()
            ->join('order_products', 'order_products.product_id', '=', 'products.id')
            ->sum(DB::raw($sold));
        $orders = DB::table('orders')->count();

        $salesByCategory = Product::query()
            ->join('order_products', 'order_products.product_id', '=', 'products.id')
            ->leftJoin('categories', 'categories.id', '=', 'products.category_id')
            ->selectRaw("$label as label, SUM($sold) as total")
            ->groupBy('label')->orderByDesc('total')->get();

        $monthly = Product::query()
            ->join('order_products', 'order_products.product_id', '=', 'products.id')
            ->join('orders', 'orders.id', '=', 'order_products.order_id')
            ->where('orders.date', '>=', now()->subMonths(11)->startOfMonth())
            ->selectRaw("DATE_FORMAT(orders.date, '%Y-%m') as month, SUM($sold) as total")
            ->groupBy('month')->orderBy('month')->get();

        $byCategory = Product::query()
            ->leftJoin('categories', 'categories.id', '=', 'products.category_id')
            ->selectRaw("$label as label, COUNT(*) as total")
            ->groupBy('label')->orderByDesc('total')->get();

        $perCategory = Product::query()
            ->leftJoin('categories', 'categories.id', '=', 'products.category_id')
            ->selectRaw("$label as label, SUM(products.price) as total_price, AVG(products.price) as avg_price, MIN(products.price) as min_price")
            ->groupBy('label')->get();

        $recent = Product::query()
            ->leftJoin('categories', 'categories.id', '=', 'products.category_id')
            ->select('products.id', 'products.name', 'products.price', 'products.image')
            ->selectRaw("$label as category_name")
            ->orderByDesc('products.id')->take(5)->get()
            ->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'price' => (float) $p->price,
                'category' => $p->category_name,
                'image_url' => $p->image ? asset('storage/' . $p->image) : null,
            ]);

        $named = fn ($q) => $q->get(['name', 'price'])
            ->map(fn ($p) => ['label' => $p->name, 'value' => (float) $p->price])->values();

        return response()->json([
            'kpis' => [
                'sales_value'    => $sales,
                'avg_per_order'  => $orders ? $sales / $orders : 0,
                'total_products' => Product::count(),
                'categories'     => Category::count(),
                'orders'         => $orders,
                'units_ordered'  => (int) DB::table('order_products')->sum('quantity'),
                'catalog_value'  => (float) Product::sum(DB::raw('price * quantity')),
            ],
            'monthly_sales' => $monthly->map(fn ($m) => ['month' => $m->month, 'value' => (float) $m->total])->values(),
            'products_by_category' => $this->bars($byCategory, 'label', 'total'),
            'sales_by_category' => $this->bars($salesByCategory, 'label', 'total'),
            'recent' => $recent,
            'insights' => [
                'highest'    => $named(Product::orderByDesc('price')->take(8)),
                'cheapest'   => $named(Product::orderBy('price')->take(8)),
                'first_five' => $named(Product::orderBy('id')->take(5)),
                'price_total' => (float) Product::sum('price'),
                'price_avg'   => (float) Product::avg('price'),
                'price_max'   => (float) Product::max('price'),
                'price_min'   => (float) Product::min('price'),
                'total_per_category' => $this->bars($perCategory->sortByDesc('total_price'), 'label', 'total_price'),
                'avg_per_category'   => $this->bars($perCategory->sortByDesc('avg_price'), 'label', 'avg_price'),
                'min_per_category'   => $this->bars($perCategory->sortByDesc('min_price'), 'label', 'min_price'),
                'avg_ascending'      => $this->bars($perCategory->sortBy('avg_price'), 'label', 'avg_price'),
            ],
        ]);
    }
}
