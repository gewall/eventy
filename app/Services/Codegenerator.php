<?php

namespace App\Services;

class Codegenerator
{
    protected $passcodeLength = 6;

    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function generateCode(): string
    {
        return str_pad(random_int(0, 999999), $this->passcodeLength, '0', STR_PAD_LEFT);
    }

    public function generateToken(): string
    {
        return bin2hex(random_bytes(32));
    }
}
