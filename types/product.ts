export interface Product{
    id: number;
    title: string;
    slug: string;
    category: string;
    brand: string;
    price: number;
    discount: number;
    rating: number;
    stock: number;
    image: string;
    images: string[];
    description: string;
    specifications: string[];
    featured: boolean;
}