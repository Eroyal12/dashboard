export interface CryptoData {
    id: string;
    name: string;
    symbol: string;
    image: string;
    price: number;
    change24h: number;
}

export interface CoingeckoResponseItem {
    id: string;
    symbol: string;
    name: string;
    image: string;
    current_price: number;
    price_change_percentage_24h: number;
}

export interface PaginationProps {
    currentPage: number;
    totalPages: number;
    goToPage: (page: number) => void;
}