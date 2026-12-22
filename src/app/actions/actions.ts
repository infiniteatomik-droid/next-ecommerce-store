'use server';
import { IProduct } from "../data/Iproducts";

export interface IActionResult {
        succes: boolean;
        message: string;
    }

export async function addToCart(productID: IProduct['id']) {
    if(Number.isInteger(productID) && productID > 0) {
        return {
            succes: true,
            message: `Product ID is valid, ID: ${productID}`
        }
    } else if(!Number.isInteger(productID) || productID <= 0) {
        return {
            succes: false,
            message: 'Invalid product ID'
        }
    } else {
        return {
            succes: false,
            message: 'Something went wrong'
        }
    }
}