<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Http\Requests\StoreEventRequest;
use App\Http\Requests\UpdateEventRequest;
use App\Models\Registration;
use App\Services\SlugGenerator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class EventController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $sortField = $request->input('sort_field', 'start_date');
        $sortDirection = $request->input('sort_dir', 'desc');

        $events = Event::query()
            ->when($request->filter, function ($query, $filter) {
                $query->where('title', 'ilike', "%{$filter}%");
            })
            ->orderBy($sortField, $sortDirection)
            ->paginate(10)->withQueryString();
        return Inertia::render('dashboard/events/index', compact('events'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('dashboard/events/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(SlugGenerator $slugGenerator, StoreEventRequest $request)
    {
        $userId = auth()->guard()->id();
        $slug = $slugGenerator->generateSlug($request->title);
        Event::create([
            'slug' => $slug,
            'user_id' => $userId,
            ...$request->validated(),
        ]);

        Inertia::flash('toast',['message' => 'Event Created Sucessfully!!']);

        return redirect()->route('events.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Event $event)
    {
        return Inertia::render('dashboard/events/show', compact('event'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Event $event)
    {
        return Inertia::render('dashboard/events/edit', compact('event'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateEventRequest $request, Event $event)
    {
        $event->update($request->validated());
        Inertia::flash('toast',['message' => 'Event Updated Sucessfully!!']);
        return redirect()->route('events.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Event $event)
    {
        $event->delete();
        Inertia::flash('toast',['message' => 'Event Deleted Sucessfully!!']);
        return redirect()->route('events.index');
    }

    public function updateEventStatus(Event $event)
    {
        $event->update(['is_checkin_open' => !$event->is_checkin_open]);
        Inertia::flash('toast',['message' => 'Event Status Updated Sucessfully!!','status' => 'success']);
        return redirect()->back();
    }

    public function checkinQrView(Request $request, Event $event)
    {
        if(!$event->is_checkin_open) {
            Inertia::flash('toast',['status' => 'error', 'message' => 'Check-in is not open for this event.']);
            return redirect()->back();
        }

        $registration = Registration::query()->leftJoin('attendees', 'registrations.attendee_id', '=', 'attendees.id')
            ->select('registrations.*')->with(['event','attendee'])
            ->where('registrations.event_id', $event->id)
            ->where('registrations.is_attended', true)
            ->orderBy('checked_in_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        // $event = $event->where('slug', $event->slug)->first();

        return Inertia::render('dashboard/events/attendees/checkin-qr', compact(
            'registration',
            'event'
        ));
    }

    public function checkinQrScan(Request $request, Event $event)
    {
        $validated = $request->validate([
            'qr_token' => 'required|string',
        ]);

        $registration = Registration::query()
            ->where('qr_token', $validated['qr_token'])
            ->first();

        if (!$registration) {
            Inertia::flash('toast', ['status' => 'error', 'message' => 'Invalid QR token']);
            return redirect()->back();
        }

        if ($registration->is_attended) {
            Inertia::flash('toast', ['status' => 'error', 'message' => 'Already checked in']);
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

        Inertia::flash('toast', ['status' => 'success', 'message' => 'Check-in successful']);

        return redirect()->back();
    }

    public function checkinPasscodeView(Request $request, Event $event)
    {
        if(!$event->is_checkin_open) {
            Inertia::flash('toast',['status' => 'error', 'message' => 'Check-in is not open for this event.']);
            return redirect()->back();
        }

        $registration = Registration::query()->leftJoin('attendees', 'registrations.attendee_id', '=', 'attendees.id')
            ->select('registrations.*')->with(['event','attendee'])
            ->where('registrations.event_id', $event->id)
            ->where('registrations.is_attended', true)
            ->orderBy('checked_in_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        // $event = $event->where('slug', $event->slug)->first();

        return Inertia::render('dashboard/events/attendees/checkin-passcode', compact(
            'registration',
            'event'
        ));
    }

}
