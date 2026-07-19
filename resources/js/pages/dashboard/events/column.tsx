import type { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { ArrowUpDown, MoreHorizontal, Eye, Edit, Users2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Event } from '@/types/event';

export const getColumns = (actions: {
    onAttendees: (event: Event) => void;
    onDetail: (event: Event) => void;
    onEdit: (event: Event) => void;
    onDelete: (event: Event) => void;
    setSorting: (field: string, direction: 'asc' | 'desc') => void;
}): ColumnDef<Event>[] => [
    {
        accessorKey: 'title',
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => {
                    column.toggleSorting(column.getIsSorted() === 'asc');
                    actions.setSorting(
                        'title',
                        column.getIsSorted() === 'asc' ? 'desc' : 'asc',
                    );
                }}
            >
                Title
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: 'slug',
        header: 'Slug',
    },
    {
        accessorKey: 'start_date',
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => {
                    column.toggleSorting(column.getIsSorted() === 'asc');
                    actions.setSorting(
                        'start_date',
                        column.getIsSorted() === 'asc' ? 'desc' : 'asc',
                    );
                }}
            >
                Start Date
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const event = row.original;

            return format(event.start_date, 'yyyy-MM-dd');
        },
    },
    {
        accessorKey: 'location',
        header: 'Location',
    },
    {
        id: 'actions',
        header: 'Action',
        cell: ({ row }) => {
            const event = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={() => actions.onAttendees(event)}
                        >
                            <Users2 className="mr-2 h-4 w-4" /> Attendees
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={() => actions.onDetail(event)}
                        >
                            <Eye className="mr-2 h-4 w-4" /> Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => actions.onEdit(event)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        {/*<DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={() => actions.onDelete(event)}
                            className="text-red-600 focus:bg-red-50 focus:text-red-600"
                        >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>*/}
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
