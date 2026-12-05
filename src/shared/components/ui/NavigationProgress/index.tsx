import { useNavigation } from "react-router-dom";

export function NavigationProgress() {
    const navigation = useNavigation();
    if (navigation.state === "idle") return null;

    return (
        <div
            role="progressbar"
            aria-label="Đang tải trang"
            aria-valuetext="Đang tải"
            className="fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-primary/20"
        >
            <span className="block h-full w-1/3 origin-left animate-pulse bg-primary motion-reduce:animate-none" />
        </div>
    );
}
