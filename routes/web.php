<?php

use App\Http\Controllers\AttendeeController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\Public\EventController as PublicEventController;
use App\Http\Controllers\RegistrationController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'landing-page')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::prefix('dashboard')->group(function () {
        Route::get('', [DashboardController::class, 'index'])->name('dashboard');
        Route::resource('events', EventController::class)->scoped(['event' => 'slug']);
        Route::patch('events/{event:slug}/open', [EventController::class, 'updateEventStatus'])->name('events.updateStatus');
        Route::get('events/{event:slug}/checkin-qr', [EventController::class, 'checkinQrView'])->name('attendees.checkinQrView');
        Route::get('events/{event:slug}/checkin-passcode', [EventController::class, 'checkinPasscodeView'])->name('attendees.checkinPasscodeView');
        Route::patch('events/{event:slug}/checkin-qr', [EventController::class, 'checkinQrScan'])->name('attendees.checkinQrScan');


        Route::prefix('events/{event}/attendees')->group(function(){
            Route::resource('', AttendeeController::class)->names('attendees')->scoped(['event' => 'slug', 'attendee' => 'id']);
            Route::put('', [AttendeeController::class, 'update'])->name('attendees.update');

        });
    });
});

Route::get('/events/{event:slug}', [RegistrationController::class, 'show'])->name('public.events.show');
Route::get('/events/{event:slug}/check', [RegistrationController::class, 'CheckRegistration'])->name('public.events.check');
Route::post('/events/{event:slug}', [RegistrationController::class, 'store'])->name('public.events.store');

Route::get('/events/{event:slug}/passcode', [AttendeeController::class, 'AttendeePasscodeView'])->name('public.events.passcode');
Route::patch('/events/{event:slug}/passcode', [AttendeeController::class, 'AttendeePasscodeSubmit'])->name('public.events.passcode.submit');

require __DIR__.'/settings.php';
