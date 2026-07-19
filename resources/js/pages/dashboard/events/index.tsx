import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { DataTable } from '@/components/data-table';
import { Button } from '@/components/ui/button';
import type { Event } from '@/types/event';
import type { ToastItem } from '@/types/notification';
import type { PaginationProps } from '@/types/pagination';
import { getColumns } from './column';

export default function EventsIndex({
    events,
}: {
    events: PaginationProps<Event>;
}) {
    const { flash } = usePage();
    const [isPending, startTransition] = useTransition();
    const [sorting, setSorting] = useState<{
        field: string;
        direction: 'asc' | 'desc';
    }>({ field: 'start_date', direction: 'desc' });
    const [filter, setFilter] = useState<string | null>(null);

    useEffect(() => {
        if (flash.toast) {
            toast.success((flash.toast as ToastItem).message! as string, {
                position: 'top-center',
            });
        }
    }, [flash]);

    useEffect(() => {
        if (
            filter === null &&
            sorting.field === 'start_date' &&
            sorting.direction === 'desc'
        ) {
            return;
        }

        startTransition(() => {
            router.get(
                '/dashboard/events',
                {
                    filter: filter,
                    sort_field: sorting.field,
                    sort_dir: sorting.direction,
                },
                {
                    preserveState: true,
                    replace: true,
                },
            );
        });
    }, [filter, sorting]);

    return (
        <>
            <Head title="Events" />
            <div className="p-4">
                <div className="flex w-full items-center justify-between">
                    <p className="text-muted-foreground">
                        Manage your events and track your hosting history.
                    </p>
                    <Button asChild variant={'outline'}>
                        <Link href="/dashboard/events/create">Add Event</Link>
                    </Button>
                </div>
                <div className="my-4">
                    <DataTable
                        columns={getColumns({
                            onAttendees: (event: Event) =>
                                router.get(
                                    '/dashboard/events/' +
                                        event.slug +
                                        '/attendees',
                                ),
                            onDetail: (event: Event) =>
                                router.get('/dashboard/events/' + event.slug),
                            onEdit: (event: Event) =>
                                router.get(
                                    '/dashboard/events/' + event.slug + '/edit',
                                ),
                            onDelete: (event: Event) =>
                                router.delete('/dashboard/events/' + event.id),
                            setSorting: (
                                field: string,
                                direction: 'asc' | 'desc',
                            ) => {
                                setSorting({ field, direction });
                            },
                        })}
                        data={events.data}
                        setFilter={(e) => setFilter(e as string)}
                        filterKey="title"
                        isPending={isPending}
                    />
                </div>
            </div>
        </>
    );
}

EventsIndex.layout = {
    breadcrumbs: [{ title: 'Events', href: '/events' }],
};
