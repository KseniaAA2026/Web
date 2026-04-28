<?php

namespace Database\Factories;

use App\Models\Subscriber;
use Illuminate\Database\Eloquent\Factories\Factory;

class SubscriptionFactory extends Factory
{
    public function definition(): array
    {
        return [
            'subscriber_id' => Subscriber::factory(),
            'service' => fake()->randomElement(['Email', 'Telegram', 'Discord', 'Webhook']),
            'topic' => fake()->randomElement(['news', 'updates', 'security', 'billing']),
            'payload' => [
                'enabled' => true,
                'priority' => fake()->randomElement(['low', 'normal', 'high']),
            ],
            'expired_at' => fake()->dateTimeBetween('+1 month', '+1 year'),
        ];
    }
}
