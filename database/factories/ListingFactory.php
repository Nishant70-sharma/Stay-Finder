<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\DB;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Listing>
 */
class ListingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categoryName = $this->faker->randomElement(['pg', 'hotel']);

        return [
            'title' => ucwords($this->faker->words(3, true)) . ' ' . ($categoryName === 'pg' ? 'Co-living PG' : 'Deluxe Hotel'),
            'description' => $this->faker->text(200) . " Located in a prime area with all amenities included such as WiFi, power backup, and regular cleaning services.",
            'category_id' => DB::table('categories')->where('name', $categoryName)->value('id'),
            'price' => $this->faker->randomFloat(2, 500, 5000),
            'address' => $this->faker->streetAddress(),
            'city' => $this->faker->city(),
            'image' => 'https://picsum.photos/seed/' . rand(1, 1000) . '/800/600',
        ];
    }
}
