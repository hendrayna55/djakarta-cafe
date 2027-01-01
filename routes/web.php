<?php

use App\Http\Controllers\Auth\SocialiteController;
use App\Http\Controllers\BackEnd\DashboardController;
use App\Http\Controllers\BackEnd\DataHistoryController;
use App\Http\Controllers\BackEnd\GalleryController;
use App\Http\Controllers\BackEnd\HistoryEventController;
use App\Http\Controllers\BackEnd\OrderController as PortalOrderController;
use App\Http\Controllers\BackEnd\PostCategoryController;
use App\Http\Controllers\BackEnd\PostController;
use App\Http\Controllers\BackEnd\ProductCategoryController;
use App\Http\Controllers\BackEnd\ProductController;
use App\Http\Controllers\BackEnd\SettingController;
use App\Http\Controllers\BackEnd\TeamController;
use App\Http\Controllers\BackEnd\TestimonialController;
use App\Http\Controllers\BackEnd\VariableController;
use App\Http\Controllers\FrontEnd\OrderController;
use App\Http\Controllers\ProfileController;
use App\Support\LandingContent;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('FrontEnd/Home/Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'content' => LandingContent::get(),
    ]);
})->name('home');

Route::prefix('order')->name('order.')->controller(OrderController::class)->group(function () {
    Route::get('/', 'index')->name('index');
    Route::post('/', 'store')->name('store')->middleware('throttle:10,1');
    Route::get('/track', 'track')->name('track');
    Route::post('/track', 'find')->name('find')->middleware('throttle:10,1');
    Route::get('/track/{token}', 'show')->name('show')->whereAlphaNumeric('token');
    Route::get('/track/{token}/add', 'add')->name('add')->whereAlphaNumeric('token');
    Route::post('/track/{token}/items', 'addItems')
        ->name('items.store')
        ->whereAlphaNumeric('token')
        ->middleware('throttle:10,1');
    Route::post('/track/{token}/items/{item}/rating', 'rate')
        ->name('rate')
        ->whereAlphaNumeric('token')
        ->whereNumber('item')
        ->middleware('throttle:30,1');
    Route::get('/track/{token}/receipt', 'receipt')->name('receipt')->whereAlphaNumeric('token');
});

Route::get('/dashboard', function () {
    return redirect()->route('portal.index');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::prefix('portal')->middleware('auth')->name('portal.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('index');
    Route::patch('/status', [DashboardController::class, 'updateStatus'])->name('status');

    Route::prefix('profile')->name('profile.')->controller(ProfileController::class)->group(function () {
        Route::get('/', 'edit')->name('edit');
        Route::patch('/', 'update')->name('update');
        Route::delete('/', 'destroy')->name('destroy');
    });

    Route::prefix('settings')->name('settings.')->controller(SettingController::class)->group(function () {
        Route::get('/application', 'application')->name('application');
        Route::post('/application', 'updateApplication')->name('application.update');
        Route::get('/account', 'account')->name('account');
    });

    Route::prefix('orders')->name('orders.')->controller(PortalOrderController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/{order}/confirm', 'confirm')->name('confirm')->whereNumber('order');
        Route::patch('/{order}/items/{item}', 'updateItem')->name('items.update')->whereNumber(['order', 'item']);
        Route::patch('/{order}/items/{item}/done', 'completeItem')->name('items.done')->whereNumber(['order', 'item']);
        Route::post('/{order}/pay', 'pay')->name('pay')->whereNumber('order');
        Route::post('/{order}/cancel', 'cancel')->name('cancel')->whereNumber('order');
        Route::get('/{order}/receipt', 'receipt')->name('receipt')->whereNumber('order');
    });

    Route::prefix('data-histories')->name('data-histories.')->controller(DataHistoryController::class)->group(function () {
        Route::get('/', 'index')->name('index');
    });

    Route::prefix('product-categories')->name('product-categories.')->controller(ProductCategoryController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('products')->name('products.')->controller(ProductController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('post-categories')->name('post-categories.')->controller(PostCategoryController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('posts')->name('posts.')->controller(PostController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('gallery')->name('gallery.')->controller(GalleryController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('team')->name('team.')->controller(TeamController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('testimonials')->name('testimonials.')->controller(TestimonialController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('histories')->name('histories.')->controller(HistoryEventController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });

    Route::prefix('variables')->name('variables.')->controller(VariableController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{id}', 'update')->name('update')->whereNumber('id');
        Route::delete('/{id}', 'destroy')->name('destroy')->whereNumber('id');
    });
});

Route::prefix('auth')->middleware('auth')->group(function () {
});

Route::middleware('guest')->group(function () {
    Route::get('/auth/google/redirect', [SocialiteController::class, 'redirect'])
        ->name('socialite.redirect');
    Route::get('/auth/google/callback', [SocialiteController::class, 'callback'])
        ->name('socialite.callback');
});

require __DIR__.'/auth.php';
