<?php


namespace App\Http\Controllers;

use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\Product; //i mistakenly reverese / instead of \ in the use statement, i will fix it now
use App\Models\Category;

class ProductController extends Controller
{
    public function queries(Request $request)
    {
    $query = Product::query();
    
    if ($request->has('name')) {
        $query->where('name', 'like', '%' . $request->name . '%');
    }

    return response()->json($query->get());
}
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {

        //add functuonality to get all products from the database and return them as a json response
       $products = Product::with('category')->latest('id')->paginate($request->query('per_page', 20))->withQueryString();
        $result = [];


        //loop through the products and add them to the result array
        foreach ($products as $product) {
            $result[] = [
                 'id' => $product->id,
    'code' => $product->code,
    'name' => $product->name,
    'slug' => $product->slug,
    'description' => $product->description,
    'manufacturer' => $product->manufacturer,
    'category' => $product->category,
    'price' => $product->price,
    'cost' => $product->cost,
    'quantity' => $product->quantity,
    'status' => $product->status,
    'image_url' => $product->image ? asset('storage/' . $product->image) : null,
            ];
    }
    //return the result as a json response
    return response()->json([
        'status' => true,
        'message' => 'Products retrieved successfully',
        'data' => $result,
        'meta' =>[
            'current_page' => $products->currentPage(),
            'last_page' => $products->lastPage(),
            'per_page' => $products->perPage(),
            'total' => $products->total(),
            ],
    ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */

    //same case as update method
    public function store(Request $request)
    {
        //controller for product store
         $data = $request->validate([
        'code'         => 'required|string|size:12|unique:products,code',
        'name'         => 'required|string|max:255',
        'description'  => 'nullable|string',
        'manufacturer' => 'required|string|max:255',
        'price'        => 'required|numeric|min:0',
        'cost'         => 'required|numeric|min:0',
        'quantity'     => 'required|integer|min:0',
        'image'        => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
    ]);

    // slug is required + unique in your table, so build one
    $data['slug'] = Str::slug($data['name']) . '-' . Str::lower(Str::random(6));

    if ($request->hasFile('image')) {
        $data['image'] = $request->file('image')->store('products', 'public');
    }

    $product = Product::create($data);

    return response()->json([
        'status'  => true,
        'message' => 'Product created successfully',
        'data'    => $product,
        'image_url' => $product->image ? asset('storage/' . $product->image) : null,
    ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $slug)
    {
        $product = is_numeric($slug)
            ? Product::find($slug)
            : Product::where('slug', $slug)->first();
        //to show a specific product by id slug from the database and return it as a json response
        $product = Product::where('slug', $slug)->first();

        if (!$product) {
            return response()->json([
                'status' => false,
                'message' => 'Product not found'
            ], 404);
        }

        //return the product as a json response
        return response()->json([
            'status' => true,
            'message' => 'Product retrieved successfully',
            'data' => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'category' => $product->category,
                'price' => $product->price,
                'quantity' => $product->quantity,
                'status' => $product->status,
            ]
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */

    //i dont know what to do with this update method, should i just leave it empty or should i add some code to it? you can leave it empty for now, but you might want to implement it later if you need to update products in your application.
    public function update(Request $request, string $id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json(['status' => false, 'message' => 'Product not found'], 404);
        }

        $data = $request->validate([
            'code'         => ['required', 'string', 'size:12', Rule::unique('products', 'code')->ignore($product->id)],
            'name'         => 'required|string|max:255',
            'description'  => 'nullable|string',
            'manufacturer' => 'required|string|max:255',
            'price'        => 'required|numeric|min:0',
            'cost'         => 'required|numeric|min:0',
            'quantity'     => 'required|integer|min:0',
            'image'        => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product->update($data);

        return response()->json([
            'status' => true,
            'message' => 'Product updated successfully',
            'data' => $product,
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */

    //same case as update method
   public function destroy(string $id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json(['status' => false, 'message' => 'Product not found'], 404);
        }

        $product->delete(); // soft delete: the row and its picture are kept

        return response()->json(['status' => true, 'message' => 'Product moved to trash'], 200);
    }

    public function trashed()
    {
        return response()->json([
            'status' => true,
            'data' => Product::onlyTrashed()->latest('deleted_at')->get(),
        ]);
    }

    public function restore(string $id)
    {
        $product = Product::onlyTrashed()->find($id);
        if (!$product) {
            return response()->json(['status' => false, 'message' => 'Product not found in trash'], 404);
        }

        $product->restore();

        return response()->json(['status' => true, 'message' => 'Product restored', 'data' => $product], 200);
    }
}