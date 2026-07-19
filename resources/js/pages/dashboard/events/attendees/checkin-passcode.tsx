import { Head } from '@inertiajs/react';
import { ClipboardCopy } from 'lucide-react';
import { toast } from 'sonner';
import { DataTable } from '@/components/data-table';
import { Button } from '@/components/ui/button';
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { Event, Registration } from '@/types/event';
import type { PaginationProps } from '@/types/pagination';
import { getColumnsAttendees } from './column';

const APP_URL = import.meta.env.VITE_APP_URL;

export default function CheckinPasscode({
    registration,
    event,
}: {
    registration: PaginationProps<Registration>;
    event: Event;
}) {
    return (
        <>
            <Head title={`Checkin ${event.slug}`} />
            <div className="p-4">
                <FieldSet>
                    <FieldLegend>Passcode Attendees Check-in</FieldLegend>
                    <FieldDescription>
                        List of attendees already checked-in.
                    </FieldDescription>

                    <Field>
                        <FieldContent>
                            <FieldLabel>Passcode Attendees URL</FieldLabel>
                            <div className="flex flex-col gap-2 md:flex-row">
                                <Input
                                    readOnly
                                    value={`${APP_URL || 'http://eventy.test'}/events/${event.slug}/passcode`}
                                    className="bg-muted text-muted-foreground"
                                />
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        navigator.clipboard
                                            ?.writeText(
                                                `${APP_URL || 'http://eventy.test'}/events/${event.slug}/passcode`,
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
                        <FieldContent>
                            <FieldLabel>Attendees</FieldLabel>
                            <DataTable
                                setFilter={() => {}}
                                data={registration.data}
                                columns={getColumnsAttendees()}
                            />
                        </FieldContent>
                    </Field>
                </FieldSet>
            </div>
        </>
    );
}

CheckinPasscode.layout = ({ event }: { event: Event }) => ({
    breadcrumbs: [
        { title: 'Events', href: '/dashboard/events' },
        { title: event.slug, href: `/dashboard/events/${event.slug}` },
        {
            title: 'Attendees',
            href: `/dashboard/events/${event.slug}/attendees`,
        },
        { title: 'Check-in Passcode', href: null },
    ],
});
