<?php

namespace App\Services;

use App\Models\Event;

class SlugGenerator
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function generateSlug(string $title): string
    {
        do {
            $slug = strtolower(str_replace(' ', '-', $title)) . '-' . mt_rand(100,999);
        } while (Event::where('slug', $slug)->exists());
        return $slug;
    }
}
