import { usePage } from '@inertiajs/react';
import { Bell } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Label } from './ui/label';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const { auth } = usePage().props;
    const { notifications } = (auth as any) ?? {
        unread_data: null,
        unread_count: 0,
    };

    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex w-full justify-between">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
                <div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                size="icon"
                                variant="outline"
                                className="relative"
                            >
                                <Badge
                                    // variant="outline"
                                    className="absolute -top-1 -right-1 rounded-full"
                                >
                                    {notifications.unread_count}
                                </Badge>
                                <Bell />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="py-2">
                            {notifications.unread_data &&
                                notifications.unread_data.map(
                                    (notification: any) => (
                                        <DropdownMenuItem>
                                            <div className="flex flex-col gap-1">
                                                <Label>
                                                    {notification.data.title}
                                                </Label>
                                                <p>
                                                    {notification.data.message}
                                                </p>
                                            </div>
                                        </DropdownMenuItem>
                                    ),
                                )}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}
