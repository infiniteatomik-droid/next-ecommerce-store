import { notFound } from "next/navigation";
import { IProduct } from "@/app/data/Iproducts";

export interface IProducts {
    params: Promise<{id: string}>
}

export default async function ProductPage({params}: IProducts) {
    const id = (await params).id
    const api = `https://fakestoreapi.com/products/${id}`;
    const res = await fetch(api);
    if (res.status === 404) {
        notFound();
    } else if(!res.ok) {
        throw new Error('Ошибка при загрузке данных с сервера');
    }
    const data = await res.json()
    const normalizedProduct = {
        name: data.title,
        image: data.image,
        price: data.price
    }
        return(
        <div>
            <h1>Товар найден</h1>
            <img src={normalizedProduct.image} alt={normalizedProduct.name} />
            <h2>{normalizedProduct.name}</h2>
            <h2>{normalizedProduct.price}</h2>
        </div>
    )
}