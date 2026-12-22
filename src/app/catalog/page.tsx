import { IProduct } from "../data/Iproducts";
export default async function Catalog() {
  try {
  const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error('Ошибка при загрузке данных с сервера');
      }

      const data = await response.json();
      const normalizedData = data.map((product: any) => {//преобразую имена товаров этого API на структуру своего IProduct
        console.log(data[0])
        return{
          name: product.title,
          image: product.image,
          price: product.price,
          id: product.id
      }
    })

      return(
        <div>
          {normalizedData.map((product: IProduct) => (
            <div key={product.id}>
              <img src={product.image} alt={product.name} />
              <h1>{product.name}</h1>
              <h2>{product.price}$</h2>
              <h2>{}</h2>
            </div>
          ))}
        </div>
      )
    } catch(err) {
    if(err instanceof Error){
    return(
      <div>
        <h2>{err.message}</h2>
      </div>
    )
  } else {
    return(
      <div>
        <h2>
          Sorry but I don't know what happened wrong 🤷‍♂️
        </h2>
      </div>
    )
  }
  }
}