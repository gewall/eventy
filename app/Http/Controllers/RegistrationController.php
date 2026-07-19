<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use App\Http\Requests\StoreRegistrationRequest;
use App\Http\Requests\UpdateRegistrationRequest;
use App\Models\Attendee;
use App\Models\Event;
use App\Models\User;
use App\Notifications\AttendeeRegistered;
use App\Services\Codegenerator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;

class RegistrationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CodeGenerator $codegenerator,StoreRegistrationRequest $request)
    {
        $validated = $request->validated();
        $passcode = null;
        $qrtoken = null;
        $identityCardPath = null;
        $paymentProofPath = null;

        $event = Event::query()
        ->where('id', $validated['event_id'])
        ->firstOrFail();


        $alreadyRegistered = Registration::whereHas('attendee', function ($query) use ($validated) {
            $query->where('email', $validated['email']);
        })->exists();

        if ($alreadyRegistered) {
            Inertia::flash('toast', [
                'status' => 'error',
                'message' => "Attendee already registered",
            ]);

            return redirect()->route('public.events.show', $event);
        }

        $attendee = DB::transaction(function () use ($validated, $codegenerator, $request, $event, &$passcode, &$qrtoken, &$identityCardPath, &$paymentProofPath) {

            if ($event->type === 'online') {
                $passcode = $codegenerator->generateCode();

            }else{
                $qrtoken = $codegenerator->generateToken();
            }

            if ($request->hasFile('identity_card_file')) {
                $identityCardPath = $request->file('identity_card_file')->store('documents', 'local');
            }
            if ($request->hasFile('payment_proof_file')) {
                $paymentProofPath = $request->file('payment_proof_file')->store('documents', 'local');
            }
            unset($validated['identity_card_file']);
            unset($validated['payment_proof_file']);


            $attendee = Attendee::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
            ]);


            unset($validated['name']);
            unset($validated['email']);

            Registration::create([
                ...$validated,
                'identity_card_path' => $identityCardPath ?? null,
                'payment_proof_path' => $paymentProofPath ?? null,
                'passcode' => $passcode ?? null,
                'qr_token' => $qrtoken ?? null,
                'payment_deadline' => now()->addDays(2),
                'attendee_id' => $attendee->id,
            ]);

            return $attendee;
        });

        Inertia::flash('toast', [
            'status' => 'success',
            'message' => "Registration successfully!",
            'notice' => 'Organizer will verify your registration. you will receive an email if your registration is verified.'
        ]);

        $organizer = User::find($event->user_id);

        Notification::send($organizer, new AttendeeRegistered($attendee));

        return redirect()->route('public.events.show', $event);
    }

    public function CheckRegistration(Event $event, Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
        ]);

        $registration = Registration::whereHas('attendee', function ($query) use ($validated) {
            $query->where('email', $validated['email']);
        })->first();

        if (!$registration) {
            Inertia::flash('toast', [
                'status' => 'error',
                'message' => "Registration not found!",
            ]);

            return redirect()->route('public.events.show', $event);
        }



        return Inertia::render('events/show', compact('event', 'registration'));
    }

    /**
     * Display the specified resource.
     */
    public function show(Event $event)
    {
        $event->price = number_format($event->price, 0, ',', '.');
        return Inertia::render('events/show', compact('event'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Registration $registration)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateRegistrationRequest $request, Registration $registration)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Registration $registration)
    {
        //
    }


}
