import { Head, router } from '@inertiajs/react';
import { format } from 'date-fns';
import { ClipboardCopy, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { formatCurrencyIDR } from '@/lib/currency-formatter';
import type { Event } from '@/types/event';

const APP_URL = import.meta.env.VITE_APP_URL;

export default function ShowEvent({ event }: { event: Event }) {
    return (
        <>
            <Head title={event.title} />
            <div className="p-4">
                <FieldSet>
                    <FieldLegend>Event {event.title}</FieldLegend>
                    <FieldDescription>
                        Event details for {event.title}
                    </FieldDescription>
                    <FieldGroup>
                        <Field>
                            <FieldContent>
                                <FieldLabel>Public Registration URL</FieldLabel>
                                <div className="flex gap-2">
                                    <Input
                                        readOnly
                                        value={`${APP_URL || 'http://eventy.test'}/events/${event.slug}`}
                                        className="bg-muted text-muted-foreground"
                                    />
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            navigator.clipboard
                                                ?.writeText(
                                                    `${APP_URL || 'http://eventy.test'}/events/${event.slug}`,
                                                )
                                                .then(() =>
                                                    toast.success(
                                                        'Copied to clipboard',
                                                    ),
                                                )
                                                .catch(() =>
                                                    toast.error(
                                                        'Failed to copy to clipboard',
                                                    ),
                                                );
                                        }}
                                    >
                                        <ClipboardCopy />
                                        Copy
                                    </Button>
                                </div>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Title</FieldLabel>
                                <FieldDescription>
                                    {event.title}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Slug</FieldLabel>
                                <FieldDescription>
                                    {event.slug}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Start Date</FieldLabel>
                                <FieldDescription>
                                    {format(event.start_date, 'PPP')}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>End Date</FieldLabel>
                                <FieldDescription>
                                    {format(event.end_date, 'PPP')}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Quota</FieldLabel>
                                <FieldDescription>
                                    {event.quota}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Event Type</FieldLabel>
                                <FieldDescription>
                                    {event.type}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation={'horizontal'}>
                            <FieldContent>
                                <FieldLabel>Location</FieldLabel>
                                <FieldDescription>
                                    {event.location}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldContent>
                                <FieldLabel>Description</FieldLabel>
                                <FieldDescription>
                                    {event.description}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation={'horizontal'}>
                            <FieldContent>
                                <FieldLabel>Price</FieldLabel>
                                <FieldDescription>
                                    {formatCurrencyIDR(event.price)}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Price Type</FieldLabel>
                                <FieldDescription>
                                    {event.price_type}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                            <FieldContent>
                                <FieldLabel>Bank Name</FieldLabel>
                                <FieldDescription>
                                    {event.bank_name}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Bank Account Number</FieldLabel>
                                <FieldDescription>
                                    {event.bank_account_number}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Bank Account Name</FieldLabel>
                                <FieldDescription>
                                    {event.bank_account_name}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldContent>
                                <FieldLabel>Payment Instruction</FieldLabel>
                                <FieldDescription>
                                    {event.payment_instructions}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldContent>
                                <FieldLabel>Optional Requirements</FieldLabel>

                                <Field orientation="horizontal">
                                    <Checkbox
                                        id="require_identity_card"
                                        disabled
                                        checked={event.require_identity_card}
                                    />
                                    <FieldLabel
                                        className="font-normal"
                                        htmlFor="require_identity_card"
                                    >
                                        Identity Card
                                    </FieldLabel>
                                </Field>
                                <Field orientation="horizontal">
                                    <Checkbox
                                        id="require_payment_proof"
                                        disabled
                                        checked={event.require_payment_proof}
                                    />
                                    <FieldLabel
                                        className="font-normal"
                                        htmlFor="require_payment_proof"
                                    >
                                        Payment Proof
                                    </FieldLabel>
                                </Field>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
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
                            <FieldContent>
                                <FieldLabel>PIC Email</FieldLabel>
                                <FieldDescription>
                                    {event.pic_email}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                    </FieldGroup>
                </FieldSet>
                <div className="pt-8">
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant={'destructive'}>
                                <Trash2 />
                                Delete Event
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogMedia>
                                    <Trash2 />
                                </AlertDialogMedia>
                                <AlertTitle>Delete Event?</AlertTitle>
                                <AlertDescription>
                                    Are you sure you want to delete this event?
                                    This action cannot be undone.
                                </AlertDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel variant="outline">
                                    Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                    variant="destructive"
                                    onClick={() =>
                                        router.delete(
                                            `/dashboard/events/${event.slug}`,
                                        )
                                    }
                                >
                                    Delete
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </div>
        </>
    );
}

ShowEvent.layout = ({ event }: { event: Event }) => ({
    breadcrumbs: [
        { title: 'Events', href: '/dashboard/events' },
        { title: event.slug, href: `/dashboard/events/${event.slug}` },
    ],
});
