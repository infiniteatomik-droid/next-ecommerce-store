import Image from "next/image";//для изображения
import ProductsButton from "./ProductsButton";//чтобы подключить кнопку для показа деталей продукта
import AddToCard from "./AddToCard";//чтобы подключить кнопку для добавления товара в корзину
import { ProductProps } from "@/app/data/Iproducts";//чтобы достать типы продукта
export function ProductCard(
    {size, name, price, color, brand, id}: Omit<ProductProps, 'children'>/*чтобы исключить children от обязятельных пропсов*/) {
    return(
        <div className="flex flex-col mt-4 border rounded-2xl p-6 font-bold gap-3
         bg-blue-500 hover:bg-blue-700 shadow hover:shadow-2xl transition-all duration-700"/*стили*/>
            <div className="relative h-[200px] w-full lg[400px]"/*размеры картинки*/>
                <Image
                sizes="(max-width: 768px) 100vw, 50vw" 
                priority src='/itachi.jpg' 
                alt="Itachi" 
                fill
                className="object-cover"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,..." ></Image>
            </div>
            <ProductsButton>
                <p>{name}</p>
                <p>{price}</p>
                <p>{brand}</p>
                <p>{color}</p>
                <p>{size}</p>
            </ProductsButton>
            <AddToCard id={id}/>
        </div>
    )
}