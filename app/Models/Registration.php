<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Registration extends Model
{
    protected $fillable = ['attendee_id', 'event_id', 'identity_card_path', 'payment_proof_path', 'status','passcode','qr_token','payment_deadline', 'is_attended', 'checked_in_at','name', 'email'];

    public function attendee()
    {
        return $this->belongsTo(Attendee::class);
    }

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

}
