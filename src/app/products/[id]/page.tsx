import { products } from "@/app/data/products";
import NavigationButtons from "@/app/login/NavigationButtons";
interface IProducts {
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
            <h2>{product.name}</h2>
            <h2>{product.price}</h2>
            <NavigationButtons />
        </div>
    )
}