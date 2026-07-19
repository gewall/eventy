export function formatCurrencyIDR(amount: number): string {
    return Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
    }).format(amount);
}
