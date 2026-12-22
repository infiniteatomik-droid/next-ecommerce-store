import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { IProduct, products } from "./Iproducts";

export function getProducts() {
    'use cache';
    cacheTag('products')
    cacheLife('weeks')
    return products;
}

export async function addProduct(newProduct: IProduct) {
    'use server';
    products.push(newProduct);
    revalidateTag('products', 'max');
}