<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('listings', function (Blueprint $table) {
            if (!Schema::hasColumn('listings', 'category_id')) {
                $table->foreignId('category_id')->nullable()->after('id');
            }
        });

        // Ensure categories exist
        $now = now();
        DB::table('categories')->insertOrIgnore([
            ['name' => 'pg', 'created_at' => $now, 'updated_at' => $now],
            ['name' => 'hotel', 'created_at' => $now, 'updated_at' => $now],
        ]);

        // Backfill category_id from old listings.type (MariaDB-safe)
        DB::table('categories')->select('id', 'name')->get()->each(function ($category) {
            DB::table('listings')
                ->where('type', $category->name)
                ->update(['category_id' => $category->id]);
        });

        // Make category_id required
        Schema::table('listings', function (Blueprint $table) {
            $table->foreignId('category_id')->nullable(false)->change();
        });

        // Add FK constraint
        Schema::table('listings', function (Blueprint $table) {
            $table->foreign('category_id')->references('id')->on('categories')->cascadeOnDelete();
        });

        // Drop old type column
        Schema::table('listings', function (Blueprint $table) {
            $table->dropColumn('type');
        });
    }

    public function down(): void
    {
        // Re-add type column (nullable)
        Schema::table('listings', function (Blueprint $table) {
            $table->enum('type', ['pg', 'hotel'])->nullable()->after('id');
        });

        // Restore type values from category (MariaDB-safe)
        DB::table('categories')->select('id', 'name')->get()->each(function ($category) {
            DB::table('listings')
                ->where('category_id', $category->id)
                ->update(['type' => $category->name]);
        });

        // Remove FK and category_id
        Schema::table('listings', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
        });

        Schema::table('listings', function (Blueprint $table) {
            $table->dropColumn('category_id');
        });
    }
};

