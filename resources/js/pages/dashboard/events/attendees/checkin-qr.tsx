import { Head, router, usePage } from '@inertiajs/react';
import { Html5Qrcode } from 'html5-qrcode';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import CameraGuard from '@/components/camera-guard';
import { DataTable } from '@/components/data-table';

import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';
import { Spinner } from '@/components/ui/spinner';
import type { Event, Registration } from '@/types/event';
import type { PaginationProps } from '@/types/pagination';
import { getColumnsAttendees } from './column';

export default function CheckinQR({
    registration,
    event,
}: {
    registration: PaginationProps<Registration>;
    event: Event;
}) {
    const { flash } = usePage();
    const scannerRef = useRef<Html5Qrcode | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (flash.toast) {
            toast[
                (flash.toast as { status: string }).status as
                    'success' | 'error'
            ]((flash.toast as any).message, {
                position: 'top-center',
            });
        }
    }, [flash.toast]);

    useEffect(() => {
        // console.log(containerRef.current);
        //

        if (!scannerRef.current) {
            scannerRef.current = new Html5Qrcode('reader');

            scannerRef.current?.start(
                { facingMode: 'environment' },
                {
                    fps: 10,
                    qrbox: { width: 200, height: 200 },
                },
                (decode: any) => {
                    console.log(decode);

                    if (loading) {
                        scannerRef.current?.clear();

                        return;
                    }

                    router.patch(
                        `/dashboard/events/${event.slug}/checkin-qr`,
                        {
                            qr_token: decode,
                        },
                        {
                            onStart: () => {
                                setLoading(true);
                            },
                            onFinish: () => {
                                setLoading(false);
                            },
                        },
                    );
                    scannerRef.current?.clear();
                },
                () => {
                    // console.error(error);
                },
            );
        }

        return () => {
            (async () => {
                if (scannerRef.current?.isScanning) {
                    await scannerRef.current.stop();
                }

                scannerRef.current?.clear();
            })();
        };
    }, [event.slug, loading]);

    console.log(registration, loading);

    return (
        <>
            <Head title="Checkin QR" />
            <div className="p-4">
                <FieldSet>
                    <FieldLegend>Qr Code Scanner</FieldLegend>
                    <FieldDescription>
                        Click the button below to start scanning QR codes.
                    </FieldDescription>
                </FieldSet>
                <div className="py-4">
                    <CameraGuard>
                        <div></div>
                    </CameraGuard>
                    <div className="relative">
                        {loading && (
                            <div className="absolute top-0 left-0 z-999 flex h-full w-full items-center justify-center bg-black/80">
                                <Spinner className="size-20 text-cyan-600" />
                            </div>
                        )}
                        <div id="reader" />
                    </div>
                </div>
                <FieldSet>
                    <Field>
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

CheckinQR.layout = ({ event }: { event: Event }) => ({
    breadcrumbs: [
        { title: 'Events', href: '/dashboard/events' },
        { title: event.slug, href: `/dashboard/events/${event.slug}` },
        {
            title: 'Attendees',
            href: `/dashboard/events/${event.slug}/attendees`,
        },
        { title: 'Check-in QR', href: null },
    ],
});
