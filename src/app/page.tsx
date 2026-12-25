import { Suspense } from "react"
import Catalog from "./catalog/page"

export default function MainPage() {
    return(
        <div>
            <div>
                <h2 className="font-bold text-red-500 text-5xl">My first site</h2>
            <h1 className="font-bold text-blue-500 text-2xl">ChatGPT</h1>
            </div>
            <div className='grid grid-cols-1 
        md:grid-cols-2 lg:grid-cols-3 
        xl:grid-cols-4 gap-6'>
           <Suspense fallback='Wait a moment'><Catalog /></Suspense>
            </div>
        </div>
    )
}