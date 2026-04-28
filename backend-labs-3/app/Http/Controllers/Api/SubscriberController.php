<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreSubscriberRequest;
use App\Http\Requests\UpdateSubscriberRequest;
use App\Http\Resources\SubscriberResource;
use App\Services\SubscriberService;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class SubscriberController extends Controller
{
    public function __construct(
        private readonly SubscriberService $subscriberService
    ) {
    }

    public function index(Request $request)
    {
        $subscribers = $this->subscriberService->getAll($request->query());

        return SubscriberResource::collection($subscribers);
    }

    public function store(StoreSubscriberRequest $request)
    {
        $subscriber = $this->subscriberService->create($request->validated());

        return (new SubscriberResource($subscriber))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function show(string $subscriberId)
    {
        $subscriber = $this->subscriberService->findById($subscriberId);

        return new SubscriberResource($subscriber);
    }

    public function update(UpdateSubscriberRequest $request, string $subscriberId)
    {
        $subscriber = $this->subscriberService->update(
            $subscriberId,
            $request->validated()
        );

        return new SubscriberResource($subscriber);
    }

    public function destroy(string $subscriberId)
    {
        $this->subscriberService->delete($subscriberId);

        return response()->noContent();
    }
}
