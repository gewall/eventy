<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreRegistrationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email'],
            'event_id' => ['required', 'exists:events,id'],
            'identity_card_file' => ['nullable', 'file', 'mimes:jpeg,jpg,png','max:2048'],
            'payment_proof_file' => ['nullable', 'file', 'mimes:jpeg,jpg,png','max:2048'],
        ];
    }
}
