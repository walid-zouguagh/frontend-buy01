export interface Product {
    id?: string;
    title: string;
    description: string;
    price: number;
    sellerId?: string;
    imageUrls: string[];
    createdAt?: string;
}
