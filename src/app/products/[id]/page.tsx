import NavigationButtons from "@/app/login/NavigationButtons";
import ProductPageLogic from "./ProductPageLogic";
import { Suspense } from "react";
import { IProducts } from "./ProductPageLogic";

export default function ProductPage({params}: IProducts) {
    return(
        <div>
            <Suspense fallback={<p>Wait</p>}><ProductPageLogic params={params}/></Suspense>
            <NavigationButtons />
        </div>
    )
}