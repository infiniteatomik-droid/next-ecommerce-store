'use client';
import { useState } from "react";
import { ProductProps } from "@/app/data/Iproducts";

export default function ProductsButton({children}: Pick<ProductProps, 'children'>) {
    const [state, setState] = useState(false);
    return(
        <div>
            {state && (
            <div>
            {children}
            </div>
            )}
            <button onClick={() => setState(!state)}>{state ? 'hide details' : 'show details'}</button>
        </div>
    )
}