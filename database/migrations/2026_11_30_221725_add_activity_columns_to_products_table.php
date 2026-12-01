<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            //new new
            $table->string('code', 12)->nullable()->unique()->after('id');
            $table->string('manufacturer')->nullable();
            $table->decimal('cost', 10, 2)->nullable();
            $table->string('image')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            //old old
            $table->dropUnique(['code']);
            $table->dropColumn(['code', 'manufacturer', 'cost', 'image']);
        });
    }
};
