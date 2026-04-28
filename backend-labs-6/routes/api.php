<?php

use App\Http\Controllers\Api\SubscriberController;
use App\Http\Controllers\Api\SubscriptionController;
use App\Http\Middleware\CheckKeycloakRole;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'framework' => 'Laravel',
        'database' => 'MySQL',
        'auth' => 'Keycloak',
    ]);
});

Route::middleware(['auth:api'])->group(function () {
    Route::get('/subscribers', [SubscriberController::class, 'index'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiViewer');

    Route::get('/subscribers/{subscriberId}', [SubscriberController::class, 'show'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiViewer');

    Route::post('/subscribers', [SubscriberController::class, 'store'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiWriter');

    Route::put('/subscribers/{subscriberId}', [SubscriberController::class, 'update'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiWriter');

    Route::delete('/subscribers/{subscriberId}', [SubscriberController::class, 'destroy'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiWriter');

    Route::get('/subscriptions', [SubscriptionController::class, 'index'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiViewer');

    Route::get('/subscriptions/{subscriptionId}', [SubscriptionController::class, 'show'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiViewer');

    Route::post('/subscriptions', [SubscriptionController::class, 'store'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiWriter');

    Route::put('/subscriptions/{subscriptionId}', [SubscriptionController::class, 'update'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiWriter');

    Route::delete('/subscriptions/{subscriptionId}', [SubscriptionController::class, 'destroy'])
        ->middleware(CheckKeycloakRole::class . ':subscriber-app,SubscriberApiWriter');
});
