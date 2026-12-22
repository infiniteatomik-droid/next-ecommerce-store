import { cacheLife, cacheTag, updateTag } from "next/cache";

const categories = ['Smartphones', 'Laptops', 'Watches'];

export async function getCategories() {
    'use cache';
    cacheLife('max');
    cacheTag('categories');
    return categories;
}

export async function addCategories(newCategorie: string) {
    'use server';
    categories.push(newCategorie);
    updateTag('categories');
}