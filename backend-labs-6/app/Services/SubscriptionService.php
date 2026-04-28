<?php

namespace App\Services;

use App\Models\Subscription;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class SubscriptionService
{
    public function getAll(array $filters): LengthAwarePaginator
    {
        $limit = (int) ($filters['limit'] ?? 10);
        $limit = min(max($limit, 1), 50);

        $sortBy = $filters['sort_by'] ?? 'id';
        $sortOrder = strtolower($filters['sort_order'] ?? 'asc');

        $allowedSortFields = ['id', 'service', 'topic', 'expired_at', 'created_at', 'updated_at'];

        if (!in_array($sortBy, $allowedSortFields, true)) {
            $sortBy = 'id';
        }

        if (!in_array($sortOrder, ['asc', 'desc'], true)) {
            $sortOrder = 'asc';
        }

        return Subscription::query()
            ->orderBy($sortBy, $sortOrder)
            ->paginate($limit);
    }

    public function findById(string $subscriptionId): Subscription
    {
        return Subscription::query()->findOrFail($subscriptionId);
    }

    public function create(array $data): Subscription
    {
        return Subscription::create($data);
    }

    public function update(string $subscriptionId, array $data): Subscription
    {
        $subscription = $this->findById($subscriptionId);
        $subscription->update($data);

        return $subscription->refresh();
    }

    public function delete(string $subscriptionId): void
    {
        $subscription = $this->findById($subscriptionId);
        $subscription->delete();
    }
}
