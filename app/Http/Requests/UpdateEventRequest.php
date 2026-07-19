<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateEventRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date'],
            'quota' => ['required', 'integer'],
            'type' => ['required', 'in:online,offline'],
            'location' => ['required', 'string', 'max:255'],
            'price_type' => ['required', 'in:free,paid'],
            'price' => ['nullable', 'numeric'],
            'bank_name' => ['nullable', 'string', 'max:255'],
            'bank_account_name' => ['nullable', 'string', 'max:255'],
            'bank_account_number' => ['nullable', 'string', 'max:255'],
            'payment_instructions' => ['nullable', 'string', 'max:255'],
            'require_identity_card' => ['nullable', 'boolean'],
            'require_payment_proof' => ['nullable', 'boolean'],
            'pic_name' => ['required', 'string', 'max:255'],
            'pic_number' => ['required', 'string', 'max:255'],
            'pic_email' => ['required', 'email', 'max:255'],
            'is_checkin_open' => ['nullable', 'boolean'],
        ];
    }
}
