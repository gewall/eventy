// 1. Tipe untuk objek "links" bawaan Laravel Pagination
interface LinkItem {
    url: string | null;
    label: string;
    active: boolean;
    page: number;
}

// 2. Generic Interface untuk Pagination (bisa dipakai untuk model apa saja)
export type PaginationProps<T> = {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: LinkItem[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number; // Total seluruh data di database (misal: 2 data)
};

export type SortingType = {
    field: string;
    direction: 'asc' | 'desc';
};
