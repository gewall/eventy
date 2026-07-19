import { Head, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { Card } from '@/components/ui/card';
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';

import { formatCurrencyIDR } from '@/lib/currency-formatter';
import type {
    Event,
    PriceType,
    Registration as RegistrationType,
} from '@/types/event';
import type { ToastItem } from '@/types/notification';

import CheckRegistration from './_sections/check-registration';
import Registration from './_sections/registration';

export default function ShowEvent({
    event,
    registration,
}: {
    event: Event;
    registration: RegistrationType;
}) {
    const { flash } = usePage();

    useEffect(() => {
        if (flash.toast) {
            toast[(flash.toast as ToastItem).status as 'success' | 'error'](
                (flash.toast as ToastItem).message!,
                {
                    position: 'top-center',
                },
            );
        }
    }, [flash]);

    return (
        <>
            <Head title="Event" />
            <div className="grid gap-4 md:grid-cols-2">
                <FieldSet>
                    <FieldLegend>{event.title}</FieldLegend>
                    <FieldDescription>{event.description}</FieldDescription>
                    <FieldGroup>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Start Date</FieldLabel>
                                <FieldDescription>
                                    {format(new Date(event.start_date), 'PPP')}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>End Date</FieldLabel>
                                <FieldDescription>
                                    {format(new Date(event.end_date), 'PPP')}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Quota</FieldLabel>
                                <FieldDescription>
                                    0/{event.quota}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Event Type</FieldLabel>
                                <FieldDescription>
                                    {event.type}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Location</FieldLabel>
                                <FieldDescription>
                                    {event.location}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Price</FieldLabel>
                                <FieldDescription>
                                    {event.price_type === ('paid' as PriceType)
                                        ? formatCurrencyIDR(event.price)
                                        : 'Free'}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Price Type</FieldLabel>
                                <FieldDescription>
                                    {event.price_type}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        {event.bank_name &&
                            event.bank_account_name &&
                            event.bank_account_number && (
                                <>
                                    <Field orientation={'horizontal'}>
                                        <FieldContent>
                                            <FieldLabel>Bank Name</FieldLabel>
                                            <FieldDescription>
                                                {event.bank_name}
                                            </FieldDescription>
                                        </FieldContent>

                                        <FieldContent>
                                            <FieldLabel>
                                                Bank Account Name
                                            </FieldLabel>
                                            <FieldDescription>
                                                {event.bank_account_name}
                                            </FieldDescription>
                                        </FieldContent>
                                    </Field>
                                    <Field>
                                        <FieldContent>
                                            <FieldLabel>
                                                Bank Account Number
                                            </FieldLabel>
                                            <FieldDescription>
                                                {event.bank_account_number}
                                            </FieldDescription>
                                        </FieldContent>
                                    </Field>
                                </>
                            )}
                        <Field orientation={'horizontal'}>
                            <FieldContent>
                                <FieldLabel>PIC Name</FieldLabel>
                                <FieldDescription>
                                    {event.pic_name}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>PIC Phone Number</FieldLabel>
                                <FieldDescription>
                                    {event.pic_number}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldContent>
                                <FieldLabel>PIC Email</FieldLabel>
                                <FieldDescription>
                                    {event.pic_email}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                    </FieldGroup>
                </FieldSet>
                <Card className="-space-y-2 px-4 md:px-8">
                    <Registration
                        event={event}
                        notice={
                            flash.toast
                                ? ((
                                      flash.toast as ToastItem & {
                                          notice: string;
                                      }
                                  )?.notice as string)
                                : undefined
                        }
                    />

                    <p className="font-light text-muted-foreground">Or</p>
                    <CheckRegistration
                        event={event}
                        registration={registration}
                    />
                </Card>
            </div>
        </>
    );
}
