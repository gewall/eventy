import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
} from '@tanstack/react-table';
import type {
    ColumnDef,
    ColumnFiltersState,
    RowSelectionState,
} from '@tanstack/react-table';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import { Spinner } from './ui/spinner';

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    filterKey?: string; // Kolom yang ingin difilter (contoh: "name" atau "email")
    filterPlaceholder?: string;
    setFilter: (filter: string | undefined) => void;
    isPending?: boolean;
    filterFieldKey?: string;
    filterField?: React.ReactNode;
    onSelectionChange?: (selection: any) => void;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    filterKey,
    filterPlaceholder = 'Filter data...',
    setFilter = () => {},
    isPending = false,
    filterFieldKey,
    filterField,

    onSelectionChange = () => {},
}: DataTableProps<TData, TValue>) {
    // const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        // onSortingChange: setSorting,
        // getSortedRowModel: getSortedRowModel(),
        onColumnFiltersChange: setColumnFilters,
        getFilteredRowModel: getFilteredRowModel(),
        onRowSelectionChange: setRowSelection,
        state: {
            // sorting,
            columnFilters,
            rowSelection,
        },
    });

    useEffect(() => {
        const selectedData = table
            .getFilteredSelectedRowModel()
            .rows.map((row) => row.original);
        onSelectionChange(selectedData);
    }, [rowSelection, onSelectionChange, table]);

    // useEffect(() => {
    //     (() => {
    //         startTransition(() => {
    //             router.get('/dashboard/events',
    //                 {filter: filter,},
    //                 {
    //                     preserveState: true,
    //                     replace: true,
    //                 },
    //             );
    //         });
    //     })()

    // },[filter])

    return (
        <div className="space-y-4">
            {/* Bagian Atas: Filtering */}
            {filterKey && (
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                    <div className="gap-4">
                        <Input
                            placeholder={filterPlaceholder}
                            // value={
                            //     (table
                            //         .getColumn(filterKey)
                            //         ?.getFilterValue() as string) ?? ''
                            // }
                            // onChange={(event) =>
                            //     table
                            //         .getColumn(filterKey)
                            //         ?.setFilterValue(event.target.value)
                            // }

                            onChange={(e) => {
                                setFilter(e.target.value);
                            }}
                            className="max-w-sm"
                        />

                        {isPending && <Spinner />}
                    </div>
                    {filterFieldKey && filterField}
                </div>
            )}

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                      header.column.columnDef
                                                          .header,
                                                      header.getContext(),
                                                  )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={
                                        row.getIsSelected() && 'selected'
                                    }
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    Data Not Found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="flex-1 text-sm text-muted-foreground">
                    Page {table.getState().pagination.pageIndex + 1} from{' '}
                    {table.getPageCount()}
                </div>
                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
