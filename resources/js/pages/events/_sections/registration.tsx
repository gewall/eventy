import { useForm } from '@inertiajs/react';
import { InfoIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import type { RegistrationCreateForm, Event } from '@/types/event';

export default function Registration({
    event,
    notice,
}: {
    event: Event;
    notice?: string;
}) {
    const { data, setData, processing, errors, post } =
        useForm<RegistrationCreateForm>({
            name: '',
            email: '',
            event_id: event.id,
            identity_card_file: null,
            payment_proof_file: null,
        });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        post('/events/' + event.slug);
    };

    return (
        <div className="flex flex-col gap-2">
            <Label className="text-lg">Registration</Label>
            <form onSubmit={handleSubmit}>
                <FieldSet>
                    <FieldGroup>
                        <Field>
                            <FieldContent>
                                <FieldLabel>Name</FieldLabel>
                                <Input
                                    placeholder="Enter your name..."
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                />
                                {errors.name && (
                                    <FieldError>{errors.name}</FieldError>
                                )}
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Email</FieldLabel>
                                <Input
                                    type="email"
                                    placeholder="Enter your email..."
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                />
                                {errors.email && (
                                    <FieldError>{errors.email}</FieldError>
                                )}
                            </FieldContent>
                            {event.require_identity_card && (
                                <FieldContent>
                                    <FieldLabel>Identity Card</FieldLabel>
                                    <Input
                                        type="file"
                                        placeholder="Upload your identity card..."
                                        accept=".jpeg, .jpg, .png"
                                        onChange={(e) =>
                                            setData(
                                                'identity_card_file',
                                                e.target.files?.[0] as File,
                                            )
                                        }
                                    />
                                    <FieldDescription>
                                        Organizers will need to verify your
                                        identity card. (JPEG, JPG, PNG)
                                    </FieldDescription>
                                    {errors.identity_card_file && (
                                        <FieldError>
                                            {errors.identity_card_file}
                                        </FieldError>
                                    )}
                                </FieldContent>
                            )}
                            {event.require_payment_proof && (
                                <FieldContent>
                                    <FieldLabel>Payment Proof</FieldLabel>
                                    <Input
                                        type="file"
                                        placeholder="Upload your payment proof..."
                                        accept=".jpeg, .jpg, .png"
                                        onChange={(e) =>
                                            setData(
                                                'payment_proof_file',
                                                e.target.files?.[0] as File,
                                            )
                                        }
                                    />
                                    <FieldDescription>
                                        Make sure your payment proof is clear
                                        and legible. (JPEG, JPG, PNG)
                                    </FieldDescription>
                                    {errors.payment_proof_file && (
                                        <FieldError>
                                            {errors.payment_proof_file}
                                        </FieldError>
                                    )}
                                </FieldContent>
                            )}
                        </Field>
                        {notice && (
                            <Field>
                                <FieldContent>
                                    <Alert>
                                        <InfoIcon />
                                        <AlertTitle>
                                            Registration Notice
                                        </AlertTitle>
                                        <AlertDescription>
                                            {notice}
                                        </AlertDescription>
                                    </Alert>
                                </FieldContent>
                            </Field>
                        )}
                    </FieldGroup>
                    <Field>
                        <FieldContent>
                            <Button
                                type="submit"
                                variant="outline"
                                disabled={processing}
                            >
                                {processing && <Spinner />}Submit
                            </Button>
                        </FieldContent>
                    </Field>
                </FieldSet>
            </form>
        </div>
    );
}
