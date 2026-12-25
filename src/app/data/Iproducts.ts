import { ReactNode } from "react";

export interface IProduct {
    id: number;
    name: string;
    price: number;
    color?: string;
    size?: string;
    rating?: { rate: number, count: number };
    brand?: string;
    image: string;
}

export interface ProductProps {
    id: number;
    name: string;
    price: number;
    color?: string;
    size?: string;
    brand: string;
    children: ReactNode;
}

export const products: IProduct[] = [
    {id: 1, name: 'ПК', price: 100000, color: 'Black', size: '128px', brand: 'LG', image: '/publik/pc.jpg'},
    {id: 2, name: "Ноутбук", price: 80000, color: 'Orange', size: '128px', brand: 'Apple', image: '/publik/laptop.jpg'},
    {id: 3, name: 'Телефон', price: 50000, color: 'Blue', size: '128px', brand: 'Samsung', image: '/publik/phone.jpg'}
];