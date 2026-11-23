'use client';
import { useRouter } from "next/navigation";

export default function NavigationButtons() {
    const router = useRouter();

    const handleBack = () => {
        router.back();
    };

    const handleForward = () => {
        router.forward();
    };

    const handleRefresh = () => {
        router.refresh();
    };

    return(
        <div>
            <button onClick={handleBack}>Назад</button>
            <button onClick={handleForward}>Вперед</button>
            <button onClick={handleRefresh}>Обновить данные</button>

        </div>
    )
};