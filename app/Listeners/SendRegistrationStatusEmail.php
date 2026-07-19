<?php

namespace App\Listeners;

use App\Events\RegistrationProcessed;
use App\Mail\RegistrationStatusEmail;
use App\Services\QrGenerator;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;

class SendRegistrationStatusEmail implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(RegistrationProcessed $event): void
    {
        $qrCode = null;
        if($event->registration->status === 'approved' && $event->registration->qr_token) {
            $qrCode = (new QrGenerator())->generateQrCode($event->registration->qr_token);
        }
        Mail::to($event->attendee->email)
            ->send(new RegistrationStatusEmail($event->event, $event->registration, $event->attendee, $qrCode));
    }
}
