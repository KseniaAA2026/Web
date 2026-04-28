<?php

namespace App\Services;

use App\Models\Subscriber;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class SubscriberService
{
    public function getAll(array $filters): LengthAwarePaginator
    {
        $limit = (int) ($filters['limit'] ?? 10);
        $limit = min(max($limit, 1), 50);

        $sortBy = $filters['sort_by'] ?? 'id';
        $sortOrder = strtolower($filters['sort_order'] ?? 'asc');

        $allowedSortFields = ['id', 'email', 'name', 'created_at', 'updated_at'];

        if (!in_array($sortBy, $allowedSortFields, true)) {
            $sortBy = 'id';
        }

        if (!in_array($sortOrder, ['asc', 'desc'], true)) {
            $sortOrder = 'asc';
        }

        return Subscriber::query()
            ->with('subscriptions')
            ->orderBy($sortBy, $sortOrder)
            ->paginate($limit);
    }

    public function findById(string $subscriberId): Subscriber
    {
        return Subscriber::query()
            ->with('subscriptions')
            ->findOrFail($subscriberId);
    }

    public function create(array $data): Subscriber
    {
        return Subscriber::create($data)->load('subscriptions');
    }

    public function update(string $subscriberId, array $data): Subscriber
    {
        $subscriber = $this->findById($subscriberId);
        $subscriber->update($data);

        return $subscriber->refresh()->load('subscriptions');
    }

    public function delete(string $subscriberId): void
    {
        $subscriber = $this->findById($subscriberId);
        $subscriber->delete();
    }
}
