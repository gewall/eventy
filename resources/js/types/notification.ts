export type FlashType = {
    toast: ToastItem;
};

export type ToastItem = {
    message: string;
    status?: 'success' | 'error' | 'warning' | 'info';
};

export type NotificationItem = {
    attendeeId: number;
    message: string;
};
