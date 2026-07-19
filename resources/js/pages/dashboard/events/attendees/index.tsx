import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { ListCheck } from 'lucide-react';
import { useEffect, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { DataTable } from '@/components/data-table';
import { Button } from '@/components/ui/button';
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
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import type {
    Event,
    Registration,
    RegistrationStatus,
    RegistrationUpdateForm,
} from '@/types/event';
import type { PaginationProps } from '@/types/pagination';
import { getColumns } from './column';

export default function AttendeeIndex({
    event,
    registration,
    quota,
}: {
    event: Event;
    registration: PaginationProps<Registration>;
    quota: {
        attendeed: number;
        approved: number;
        pending: number;
        cancelled: number;
    };
}) {
    const { flash } = usePage();
    const [isPending, startTransition] = useTransition();

    const [filter, setFilter] = useState<string | null>(null);
    const [status, setStatus] = useState<RegistrationStatus | 'status' | null>(
        null,
    );
    const [selected, setSelected] = useState<Registration[]>([]);

    const { data, setData, processing } = useForm<RegistrationUpdateForm>();

    const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!data) {
            return;
        }

        const updatedSelected = selected.map((item) => ({ ...item, ...data }));
        setSelected(updatedSelected);

        router.put(
            `/dashboard/events/${event.slug}/attendees`,
            {
                attendees: updatedSelected,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    useEffect(() => {
        if (flash.toast) {
            toast[
                (flash.toast as { status: string }).status as
                    'success' | 'error'
            ]((flash.toast as { message: string }).message as string, {
                position: 'top-center',
            });
        }
    }, [flash]);

    useEffect(() => {
        if (filter === null && status === null) {
            return;
        }

        startTransition(() => {
            router.get(
                `/dashboard/events/${event.slug}/attendees`,
                {
                    filter,
                    status: status === 'status' ? null : status,
                },
                {
                    preserveState: true,
                    replace: true,
                },
            );
        });
    }, [filter, status, event.slug]);

    return (
        <>
            <Head title={`Attendees - ${event.title}`} />
            <div className="p-4">
                <FieldSet>
                    <div className="flex flex-col items-start justify-between md:flex-row md:items-center">
                        <div>
                            <FieldLegend>{event.title} Attendees</FieldLegend>
                            <FieldDescription>
                                {event.description}
                            </FieldDescription>
                        </div>
                        <div className="flex flex-col gap-2 md:flex-row">
                            {event.is_checkin_open ? (
                                event.type === 'offline' ? (
                                    <Button variant={'link'} asChild>
                                        <Link
                                            href={`/dashboard/events/${event.slug}/checkin-qr`}
                                        >
                                            Open Check-in Page
                                        </Link>
                                    </Button>
                                ) : (
                                    <Button variant={'link'} asChild>
                                        <Link
                                            href={`/dashboard/events/${event.slug}/checkin-passcode`}
                                        >
                                            Open Check-in Page
                                        </Link>
                                    </Button>
                                )
                            ) : null}

                            <Button
                                variant={'outline'}
                                onClick={() => {
                                    router.patch(
                                        `/dashboard/events/${event.slug}/open`,
                                    );
                                }}
                            >
                                <ListCheck />{' '}
                                {event.is_checkin_open ? 'Close' : 'Open'}{' '}
                                Check-in
                            </Button>
                        </div>
                    </div>
                    <FieldGroup>
                        <Field orientation={'responsive'}>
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
                        <Field orientation={'responsive'}>
                            <FieldContent>
                                <FieldLabel>Quota</FieldLabel>
                                <FieldDescription>
                                    {quota.attendeed}/{event.quota}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Approved</FieldLabel>
                                <FieldDescription>
                                    {quota.approved}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Pending</FieldLabel>
                                <FieldDescription>
                                    {quota.pending}
                                </FieldDescription>
                            </FieldContent>
                            <FieldContent>
                                <FieldLabel>Cancelled</FieldLabel>
                                <FieldDescription>
                                    {quota.cancelled}
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                    </FieldGroup>
                    <FieldGroup>
                        <Field>
                            <FieldContent>
                                <FieldLabel>List of Attendees</FieldLabel>
                                <FieldDescription>
                                    Select one or more attendees to change their
                                    status.
                                </FieldDescription>
                                <DataTable
                                    onSelectionChange={setSelected}
                                    filterKey="name"
                                    isPending={isPending}
                                    setFilter={(value) =>
                                        setFilter(value as string)
                                    }
                                    data={registration.data}
                                    columns={getColumns()}
                                    filterFieldKey="status"
                                    filterField={
                                        <div className="flex w-full flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                                            <div>
                                                <Select
                                                    onValueChange={(e) =>
                                                        setStatus(
                                                            e as RegistrationStatus,
                                                        )
                                                    }
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Status" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectGroup>
                                                            <SelectItem value="approved">
                                                                Approved
                                                            </SelectItem>
                                                            <SelectItem value="pending">
                                                                Pending
                                                            </SelectItem>
                                                            <SelectItem value="cancelled">
                                                                Cancelled
                                                            </SelectItem>
                                                            <SelectItem
                                                                value={'status'}
                                                            >
                                                                All
                                                            </SelectItem>
                                                        </SelectGroup>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            {selected.length > 0 && (
                                                <form onSubmit={handleUpdate}>
                                                    <Field
                                                        orientation={
                                                            'responsive'
                                                        }
                                                    >
                                                        <FieldContent>
                                                            <FieldLabel>
                                                                Status
                                                            </FieldLabel>
                                                            <Select
                                                                onValueChange={(
                                                                    value,
                                                                ) =>
                                                                    setData(
                                                                        'status',
                                                                        value as RegistrationStatus,
                                                                    )
                                                                }
                                                            >
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select status" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectGroup>
                                                                        <SelectItem value="approved">
                                                                            Approved
                                                                        </SelectItem>
                                                                        <SelectItem value="pending">
                                                                            Pending
                                                                        </SelectItem>
                                                                        <SelectItem value="cancelled">
                                                                            Cancelled
                                                                        </SelectItem>
                                                                    </SelectGroup>
                                                                </SelectContent>
                                                            </Select>
                                                        </FieldContent>
                                                        <FieldContent>
                                                            <FieldLabel>
                                                                Rejection Reason
                                                            </FieldLabel>
                                                            <Input
                                                                placeholder="Enter rejection reason if any..."
                                                                onChange={(e) =>
                                                                    setData(
                                                                        'rejection_reason',
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }
                                                            />
                                                        </FieldContent>
                                                        <div className="self-end">
                                                            <Button
                                                                variant={
                                                                    'outline'
                                                                }
                                                                disabled={
                                                                    processing
                                                                }
                                                            >
                                                                {processing && (
                                                                    <Spinner />
                                                                )}
                                                                Update
                                                            </Button>
                                                        </div>
                                                    </Field>
                                                </form>
                                            )}
                                        </div>
                                    }
                                />
                            </FieldContent>
                        </Field>
                    </FieldGroup>
                </FieldSet>
            </div>
        </>
    );
}

AttendeeIndex.layout = ({ event }: { event: Event }) => ({
    breadcrumbs: [
        { title: 'Events', href: '/dashboard/events' },
        { title: event.slug, href: `/dashboard/events/${event.slug}` },
        { title: 'Attendees', href: null },
    ],
});
