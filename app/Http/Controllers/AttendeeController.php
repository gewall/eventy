<?php

namespace App\Http\Controllers;

use App\Events\RegistrationProcessed;
use App\Models\Event;
use App\Models\Registration;
use App\Services\QrGenerator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

use function Pest\Laravel\get;

class AttendeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, Event $event)
    {
        $sortField = $request->query('sortField', 'attendees.name');
        $sortOrder = $request->query('sortOrder', 'desc');


        // $registration = Registration::with(['event','attendee'])->when($request->filter, function($query,$filter) {
        //     $query->whereHas('attendee', function ($q) use ($filter) {
        //         $q->where('name', 'like', '%'.$filter.'%');
        //     });
        // })->orderBy($sortField, $sortOrder)->paginate(10)->withQueryString();

        $registration = Registration::query()->leftJoin('attendees', 'registrations.attendee_id', '=', 'attendees.id')
            ->select('registrations.*')->with(['event','attendee'])
            ->when($request->filter, function($query, $filter) {
                $query->where('attendees.name', 'ilike', '%'.$filter.'%');
            })->when($request->status, function($query, $status) {
                $query->where('registrations.status', $status);
            })
            ->where('registrations.event_id', $event->id)
            ->orderBy($sortField, $sortOrder)
            ->paginate(10)
            ->withQueryString();

            if ($event->requires_identity_card || $event->requires_payment_proof) {
                foreach ($registration as $item) {
                    $identityCardURL = Storage::temporaryUrl($item->identity_card_path,now()->plus(minutes: 20));
                    $paymentProofURL = Storage::temporaryUrl($item->payment_proof_path,now()->plus(minutes: 20));

                    $item->identity_card_path = $identityCardURL;
                    $item->payment_proof_path = $paymentProofURL;
                }
            }

        $quotaQ = Registration::query()->where('event_id', $event->id)->selectRaw('
                COUNT(CASE WHEN status = \'approved\' THEN 1 END) as attendeed,
                COUNT(CASE WHEN status = \'approved\' THEN 1 END) as approved,
                COUNT(CASE WHEN status = \'pending\' THEN 1 END) as pending,
                COUNT(CASE WHEN status = \'cancelled\' THEN 1 END) as cancelled
        ')->get();

        $quota = [
            'attendeed' => $quotaQ->first()->attendeed,
            'approved' => $quotaQ->first()->approved,
            'pending' => $quotaQ->first()->pending,
            'cancelled' => $quotaQ->first()->cancelled,
        ];

        return Inertia::render('dashboard/events/attendees/index', compact('event', 'registration', 'quota'));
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
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request)
    {
        $validated = $request->validate([
            'attendees' => 'required|array',
        ]);


        DB::transaction(function () use ($validated) {


            foreach ($validated['attendees'] as $attendee) {
                $registration = Registration::with(['event', 'attendee'])->find($attendee['id']);
                if (!$registration) {
                    continue;
                }

                $dataToUpdate = [
                    'status' => $attendee['status'],
                    'rejection_reason' => $attendee['rejection_reason'] ?? null,
                    'verified_by' => auth()->guard()->id(),
                    'verified_at' => now(),
                ];
                Registration::where('id', $attendee['id'])->update($dataToUpdate);

                Log::Info('data registratiaon', $registration->toArray());
                RegistrationProcessed::dispatch($registration->event, $registration, $registration->attendee);
            }
        });


        Inertia::flash('toast',[
            'status' => 'success',
            'message' => 'Update registration sucessfully.'
        ]);
        return redirect()->back();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function AttendeePasscodeView(Event $event) {
        return Inertia::render('events/passcode', ['event' => $event]);
    }

    public function AttendeePasscodeSubmit(Request $request, Event $event) {
        $validated = $request->validate([
            'email' => 'required|email',
            'passcode' => 'required|string',
        ]);

        $registration = Registration::where('event_id', $event->id)
            ->whereHas('attendee', function ($query) use ($validated) {
                $query->where('email', $validated['email']);
            })->first();

        if (!$registration) {
            Inertia::flash('toast', [
                'status' => 'error',
                'message' => 'Invalid email or passcode.'
            ]);
            return redirect()->back();
        }

        if ($registration->passcode !== $validated['passcode']) {
            Inertia::flash('toast', [
                'status' => 'error',
                'message' => 'Invalid email or passcode.'
            ]);
            return redirect()->back();
        }

        $quota = Registration::query()
            ->where('event_id', $event->id)->where('status','approved')
            ->count();

        if ($quota >= $event->quota) {
            Inertia::flash('toast', ['status' => 'error', 'message' => 'Check-in quota exceeded']);
            return redirect()->back();
        }

        $registration->update(['checked_in_at' => now(), 'is_attended' => true]);

        Inertia::flash('toast', [
            'status' => 'success',
            'message' => 'You have successfully checked in.'
        ]);

        return redirect()->back();
    }

}
