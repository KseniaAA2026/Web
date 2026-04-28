<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateSubscriberRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $subscriberId = $this->route('subscriberId');

        return [
            'email' => [
                'sometimes',
                'email',
                'max:255',
                Rule::unique('subscribers', 'email')->ignore($subscriberId),
            ],
            'name' => ['sometimes', 'string', 'max:255'],
        ];
    }
}
