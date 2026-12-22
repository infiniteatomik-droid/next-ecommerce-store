'use client';//потому что в этом компоненте используется интерактив и хук
import { ProductProps } from "../app/data/Iproducts";//чтобы взять id
import { useState } from "react";//чтобы сделать состояние кнопки
import { addToCart } from "../app/actions/actions";//импортируем State Action
import type { IActionResult } from '../app//actions/actions'

export default function AddToCard({id}: Pick<ProductProps, 'id'>/*чтобы выбрать только id*/) {
    const [result, setResult] = useState<IActionResult | null>(null);//начальное значение сообщения от addToCart
    const [isPending, setIsPending] = useState(false);//начальное значение отключения кнопки
    async function addingProcess() {//обработчик запроса
        setIsPending(true);//отключение кнопки

        try {
        const response = await addToCart(id);//получение id товара
        setResult(response);//сохранение полученного результата
        console.log('👍')
        } catch(err) {
            setResult({
            succes: false,
            message: 'Something went wrong'
        })
        } finally {
        setIsPending(false);//включение кнопки обратно 
        }
    }
    return(
        <div>
            <h2>{result?.message}</h2>
            <button disabled={isPending}/*отключаем кнопку во время выполнения запроса*/
            onClick={addingProcess}/*функция проверки id продукта*/
            >{isPending ? 'Adding...' : 'Add to cart'}
            </button>
        </div>
    )
}