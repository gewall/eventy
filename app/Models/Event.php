<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{

    protected $fillable = [
        'title',
        'description',
        'start_date',
        'end_date',
        'quota',
        'type',
        'location',
        'price_type',
        'price',
        'bank_name',
        'bank_account_name',
        'bank_account_number',
        'payment_instructions',
        'require_identity_card',
        'require_payment_proof',
        'pic_name',
        'pic_number',
        'pic_email',
        'user_id',
        'slug',
        'is_checkin_open',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function registration()
    {
        return $this->hasMany(Registration::class);
    }
}
