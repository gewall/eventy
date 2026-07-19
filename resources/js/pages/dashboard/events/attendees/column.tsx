import { Link } from '@inertiajs/react';
import type { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import type { Registration } from '@/types/event';

export const getColumns = (): ColumnDef<Registration>[] => [
    {
        id: 'select',
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && 'indeterminate')
                }
                onCheckedChange={(value) =>
                    table.toggleAllPageRowsSelected(!!value)
                }
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: 'attendee.name',
        header: 'Name',
    },
    {
        accessorKey: 'attendee.email',
        header: 'Email',
    },
    {
        accessorKey: 'identity_card_path',
        header: 'Identity Card',
        cell: ({ row }) =>
            row.original.identity_card_path && (
                <Button variant={'link'} asChild>
                    <Link
                        href={row.original.identity_card_path || ''}
                        target="_blank"
                    >
                        View
                        <ExternalLink />
                    </Link>
                </Button>
            ),
    },
    {
        accessorKey: 'payment_proof_path',
        header: 'Payment Proof',
        cell: ({ row }) =>
            row.original.payment_proof_path && (
                <Button variant={'link'} asChild>
                    <Link
                        href={row.original.payment_proof_path || ''}
                        target="_blank"
                    >
                        View
                        <ExternalLink />
                    </Link>
                </Button>
            ),
    },
    {
        accessorKey: 'status',
        header: 'Status',
    },
];

export const getColumnsAttendees = (): ColumnDef<Registration>[] => [
    {
        accessorKey: 'attendee.name',
        header: 'Name',
    },
    {
        accessorKey: 'attendee.email',
        header: 'email',
    },
    {
        accessorKey: 'checked_in_at',
        header: 'Checked In At',
        cell: ({ row }) => format(row.original.checked_in_at, 'PPPp'),
    },
];
