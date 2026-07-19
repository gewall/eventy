import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Field, FieldContent, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import type { Event } from '@/types/event';
import type { ToastItem } from '@/types/notification';

export default function Passcode({ event }: { event: Event }) {
    const { flash } = usePage();

    const { data, setData, processing, patch, errors } = useForm<{
        email: string;
        passcode: string;
    }>({
        email: '',
        passcode: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        patch('/events/' + event.slug + '/passcode', {
            preserveState: true,
        });
    };

    useEffect(() => {
        if (flash.toast) {
            toast[(flash.toast as ToastItem).status ?? 'success'](
                (flash.toast as ToastItem).message as string,
                {
                    position: 'top-center',
                },
            );
        }
    }, [flash]);

    return (
        <>
            <Head title={`Passcode - ${event.title}`} />
            <div className="mx-auto flex w-96 flex-col items-center justify-center gap-4 py-12">
                <div className="text-center">
                    <Label className="text-lg">
                        Enter Your Passcode to Enter {event.title}
                    </Label>
                    <p className="text-muted-foreground">
                        you can find your passcode in your email inbox
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    <Field orientation={'horizontal'}>
                        <FieldContent>
                            <Input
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
                        <FieldContent>
                            <Input
                                placeholder="Enter your passcode..."
                                value={data.passcode}
                                onChange={(e) =>
                                    setData('passcode', e.target.value)
                                }
                            />
                            {errors.passcode && (
                                <FieldError>{errors.passcode}</FieldError>
                            )}
                        </FieldContent>
                        <Button
                            variant={'outline'}
                            type="submit"
                            disabled={processing}
                        >
                            {processing && <Spinner />} Submit
                        </Button>
                    </Field>
                </form>
            </div>
        </>
    );
}
