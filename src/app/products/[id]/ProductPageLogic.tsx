import { products } from "@/app/data/Iproducts";

export interface IProducts {
    params: Promise<{id: string}>
}

export default async function ProductPage({params}: IProducts) {
    const id = (await params).id;
    const product = products.find(i => i.id === Number(id));
    if(!product) {
        return(
            <div>
                <h2>Товар не найден</h2>
            </div>
        )
    }
    return(
        <div>
            <h2>Товар найден</h2>
        </div>
    )
}