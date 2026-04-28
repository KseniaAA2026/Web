<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreSubscriptionRequest;
use App\Http\Requests\UpdateSubscriptionRequest;
use App\Http\Resources\SubscriptionResource;
use App\Services\SubscriptionService;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class SubscriptionController extends Controller
{
    public function __construct(
        private readonly SubscriptionService $subscriptionService
    ) {
    }

    public function index(Request $request)
    {
        $subscriptions = $this->subscriptionService->getAll($request->query());

        return SubscriptionResource::collection($subscriptions);
    }

    public function store(StoreSubscriptionRequest $request)
    {
        $subscription = $this->subscriptionService->create($request->validated());

        return (new SubscriptionResource($subscription))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function show(string $subscriptionId)
    {
        $subscription = $this->subscriptionService->findById($subscriptionId);

        return new SubscriptionResource($subscription);
    }

    public function update(UpdateSubscriptionRequest $request, string $subscriptionId)
    {
        $subscription = $this->subscriptionService->update(
            $subscriptionId,
            $request->validated()
        );

        return new SubscriptionResource($subscription);
    }

    public function destroy(string $subscriptionId)
    {
        $this->subscriptionService->delete($subscriptionId);

        return response()->noContent();
    }
}
