<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response('
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Laravel Service</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 40px;
                    background: #f6f8fa;
                }
                .card {
                    max-width: 700px;
                    padding: 30px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                }
                h1 {
                    color: #d63384;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>PHP сервіс: Laravel</h1>
                <p>Laravel успішно запущено в Docker-контейнері.</p>
                <p>Це частина лабораторної роботи backend-labs-1.</p>
            </div>
        </body>
        </html>
    ', 200)->header('Content-Type', 'text/html; charset=UTF-8');
});

Route::get('/health', function () {
    return response()->json([
        'service' => 'php',
        'framework' => 'Laravel',
        'status' => 'ok'
    ]);
});
