import { useForm } from '@inertiajs/react';
import { Alert } from '@/components/ui/alert';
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
import type { Event, Registration as RegistrationType } from '@/types/event';

export default function CheckRegistration({
    event,
    registration,
}: {
    event: Event;
    registration: RegistrationType;
}) {
    const { data, setData, processing, errors, get } = useForm<{
        email: string;
    }>({
        email: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        get(`/events/${event.slug}/check`);
    };

    return (
        <div className="flex flex-col gap-4">
            <Label className="text-lg">Check your registration status</Label>
            <form onSubmit={handleSubmit}>
                <FieldSet>
                    <FieldGroup>
                        <Field>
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
                        </Field>
                    </FieldGroup>
                    <Field>
                        <FieldContent>
                            <Button
                                variant="outline"
                                type="submit"
                                disabled={processing}
                            >
                                {processing && <Spinner />}
                                Check
                            </Button>
                        </FieldContent>
                    </Field>
                    {registration && (
                        <>
                            <Field>
                                <FieldContent>
                                    <FieldLabel>
                                        Registration Status:{' '}
                                    </FieldLabel>
                                    <FieldDescription>
                                        {registration.status}
                                    </FieldDescription>
                                </FieldContent>
                            </Field>
                            <Field orientation="horizontal">
                                {registration.status === 'cancelled' && (
                                    <FieldContent>
                                        <FieldLabel>
                                            Cancellation Reason:{' '}
                                        </FieldLabel>
                                        <FieldDescription>
                                            {registration.rejection_reason}
                                        </FieldDescription>
                                    </FieldContent>
                                )}
                                {registration.status === 'approved' && (
                                    <>
                                        <FieldContent>
                                            <FieldLabel>
                                                Approval Date:{' '}
                                            </FieldLabel>
                                            <FieldDescription>
                                                {registration.verified_at}
                                            </FieldDescription>
                                        </FieldContent>
                                        <FieldContent>
                                            <FieldLabel>
                                                Approval By:{' '}
                                            </FieldLabel>
                                            <FieldDescription>
                                                {registration.verified_by}
                                            </FieldDescription>
                                            <Alert>
                                                Check your registration email
                                                inbox or spam.
                                            </Alert>
                                        </FieldContent>
                                    </>
                                )}
                            </Field>
                        </>
                    )}
                </FieldSet>
            </form>
        </div>
    );
}
