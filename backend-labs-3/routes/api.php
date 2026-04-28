<?php

use App\Http\Controllers\Api\SubscriberController;
use App\Http\Controllers\Api\SubscriptionController;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'framework' => 'Laravel',
        'database' => 'MySQL',
    ]);
});

Route::get('/subscribers', [SubscriberController::class, 'index']);
Route::post('/subscribers', [SubscriberController::class, 'store']);
Route::get('/subscribers/{subscriberId}', [SubscriberController::class, 'show']);
Route::put('/subscribers/{subscriberId}', [SubscriberController::class, 'update']);
Route::delete('/subscribers/{subscriberId}', [SubscriberController::class, 'destroy']);

Route::get('/subscriptions', [SubscriptionController::class, 'index']);
Route::post('/subscriptions', [SubscriptionController::class, 'store']);
Route::get('/subscriptions/{subscriptionId}', [SubscriptionController::class, 'show']);
Route::put('/subscriptions/{subscriptionId}', [SubscriptionController::class, 'update']);
Route::delete('/subscriptions/{subscriptionId}', [SubscriptionController::class, 'destroy']);
