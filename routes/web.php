<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TestController;

Route::inertia('/', 'welcome')->name('home');
// * inertia en este caso seria para componentes de react, vue o svelte
// Route::inertia('/test/{id}', 'test')->name('test');

// * Para pasar un parametro, por ejemplo, y visualizarlo en el componente, se hace de la siguiente manera
// Route::get('/test/{id}', function ($id) {
//     return Inertia::render('test', [
//         'id' => $id,
//         'name' => 'Anderson'
//     ]);
// })->name('test');
// * El metodo pasaría a ser get, y asignando una funcion anonima, retornaría como parametro del componente
// * usando Inertia, para renderizar el componente, y pasarle dicho parametro, que en este caso pueden ser mas

// ? Sin embargo, se recomienda usar controladores para una mejor legibilidad del codigo, como por ejemplo:
Route::inertia('/test/create', 'testCreate')->name('testCreate');
Route::controller(TestController::class)->group(function () {
    Route::get('/test', 'showAll')->name('testIndex');
    Route::get('/test/{id}', 'test')->name('test');
    
    Route::get('/test/edit/{id}', 'edit')->name('testEdit');
    Route::put('/test/edit/{id}', 'update')->name('testUpdate');
    
    Route::post('/test/create', 'store')->name('testStore');
    Route::delete('/test/delete/{id}', 'delete')->name('testDelete');
});