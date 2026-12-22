'use client';

type ErrorProps = {
    error: Error & {digest?: string };
    reset: () => void
}

export default function Error({reset}: ErrorProps){
    return(
        <div className="bg-white flex flex-col items-center">
            <h2 className="font-bold text-red-500 text-5xl">Something went wrong, try again</h2>
            <button className='bg-blue-500 hover:bg-blue-700 duration-700 border rounded-2xl p-6'
            onClick={()=> reset()}>Повторить</button>
        </div>
    )
}