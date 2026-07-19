import { useEffect, useState } from 'react';
import { Button } from './ui/button';

export default function CameraGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const [permissionState, setPermissionState] = useState('loading');
    const [loading, setLoading] = useState(true);

    const requestCameraAccess = async (triggerAlert = true) => {
        setLoading(true);

        try {
            // Meminta akses kamera video
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
            });

            // Jika berhasil, langsung matikan stream agar lampu kamera tidak terus menyala
            stream.getTracks().forEach((track) => track.stop());

            setPermissionState('granted');
        } catch (error) {
            console.error('Camera access denied:', error);
            setPermissionState('denied');

            if (triggerAlert) {
                alert(
                    'Camera access denied, please enable camera access in your browser settings to continue.',
                );
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            return;
        }

        if (navigator.permissions && navigator.permissions.query) {
            navigator.permissions
                .query({ name: 'camera' })
                .then((result) => {
                    setPermissionState(result.state);

                    result.onchange = () => {
                        setPermissionState(result.state);
                    };
                    setLoading(false);
                })
                .catch(() => requestCameraAccess(false))
                .finally(() => setLoading(false));
        }
    }, []);

    if (permissionState === 'loading' || loading) {
        return <h5>Loading...</h5>;
    }

    if (permissionState === 'denied') {
        return (
            <div className="space-y-2">
                <h5>
                    Camera access denied. Please enable camera access in your
                    browser settings to continue.
                </h5>
                <Button
                    variant={'outline'}
                    onClick={() => requestCameraAccess(true)}
                >
                    Retry
                </Button>
            </div>
        );
    }

    if (permissionState === 'prompt') {
        return (
            <div className="space-y-2">
                <h5>Please grant camera access to continue.</h5>
                <Button
                    variant={'outline'}
                    onClick={() => requestCameraAccess(true)}
                >
                    Retry
                </Button>
            </div>
        );
    }

    return <div className="oke">{children}</div>;
}
