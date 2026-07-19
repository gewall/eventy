export type EventType = 'online' | 'offline';
export type PriceType = 'free' | 'paid';
export type RegistrationStatus = 'pending' | 'approved' | 'cancelled';

export type Event = {
    id: number;
    title: string;
    slug: string;
    description: string;
    start_date: string;
    end_date: string;
    quota: number;
    type: EventType;
    location: string;
    price_type: PriceType;
    price: number;
    bank_name: string;
    bank_account_name: string;
    bank_account_number: string;
    payment_instructions: string;
    require_identity_card: boolean;
    require_payment_proof: boolean;
    pic_name: string;
    pic_number: string;
    pic_email: string;
    is_checkin_open: boolean;
};

export type EventCreateForm = {
    title: string;
    description: string;
    start_date: string;
    end_date: string;
    quota: number;
    type: EventType;
    location: string;
    price_type: PriceType;
    price: number;
    bank_name: string;
    bank_account_name: string;
    bank_account_number: string;
    payment_instructions: string;
    require_identity_card: boolean;
    require_payment_proof: boolean;
    pic_name: string;
    pic_number: string;
    pic_email: string;
};

export type EventUpdateForm = EventCreateForm & {
    is_checkin_open: boolean;
};

export type Attendees = {
    id: number;
    name: string;
    email: string;
};

export type AttendeesCreateForm = {
    name: string;
    email: string;
};

export type Registration = {
    id: number;
    event_id: number;
    attendee_id: number;
    identity_card_path: string;
    payment_proof_path: string;
    status: RegistrationStatus;
    rejection_reason: string;
    payment_deadline: string;
    verified_by: number;
    verified_at: string;
    passcode: string;
    qr_token: string;
    is_attended: boolean;
    checked_in_at: string;
    attendees?: Attendees[];
};

export type RegistrationCreateForm = AttendeesCreateForm & {
    event_id: number;
    identity_card_file: File | null;
    payment_proof_file: File | null;
};

export type RegistrationUpdateForm = {
    status: RegistrationStatus;
    rejection_reason: string;
};
