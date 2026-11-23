'use client';
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const handleLogin = () => {
        router.replace('/catalog');
    }
    return(
        <div>
            <button onClick={handleLogin}>Вход</button>
        </div>
    )
}