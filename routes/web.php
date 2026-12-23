<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SesionAutenticadoController;
use App\Models\User;
use GuzzleHttp\Middleware;
use App\Http\Controllers\UserRegistradoController;


Route::view('/login', 'auth.login')->name('login');
Route::view('/register', 'auth.register')->name('register');



Route::get('/login', [SesionAutenticadoController::class, 'create'])
    ->middleware('guest')
    ->name('login');

    Route::post('/login', [SesionAutenticadoController::class, 'store'])
    ->middleware('guest')
    ->name('login');


Route::post('/register', [UserRegistradoController::class, 'create'])
    ->middleware('guest')
    ->name('register');

Route::get('/register', [UserRegistradoController::class, 'store'])
    ->middleware('guest');
