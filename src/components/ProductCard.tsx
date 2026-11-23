import Image from "next/image";

interface ProductProps {
    id: number;
    name: string;
    price: number;
    color?: string;
    size?: string;
    brand: string
}

export function ProductCard({size, name, price, color, brand}: ProductProps) {
    return(
        <div className="flex flex-col mt-4 border rounded-2xl p-6 font-bold gap-3
         bg-blue-500 hover:bg-blue-700 shadow hover:shadow-2xl transition-all duration-700">
            <div className="relative h-[200px] w-full lg[400px]">
                <Image
                sizes="(max-width: 768px) 100vw, 50vw" 
                priority src='/itachi.jpg' 
                alt="Itachi" 
                fill
                className="object-cover"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,..." ></Image>
            </div>
            <div className=" flex flex-row justify-between w-full">
                <h2>Name:</h2>
                <h2>{name}</h2>
            </div>
            <div className="flex flex-row justify-between w-full">
                <h2>Price:</h2>
                <h2>{price}</h2>
            </div>
            <div className="flex flex-row justify-between w-full">
                <h2>Color:</h2>
                <h2>{color}</h2>
            </div>
            <div className="flex flex-row justify-between w-full">
                <h2>Size:</h2>
                <h2>{size}</h2>
            </div>
            <div className="flex flex-row justify-between w-full">
                <h2>Brand:</h2>
                <h2>{brand}</h2>
            </div>
        </div>
    )
}