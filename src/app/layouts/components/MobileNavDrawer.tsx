import { Drawer } from "@/shared/components/ui";
import { MainNav } from "./MainNav";

export interface MobileNavDrawerProps {
    open: boolean;
    onClose: () => void;
}

export function MobileNavDrawer({ onClose, open }: MobileNavDrawerProps) {
    if (!open) return null;

    return (
        <Drawer open={open} onClose={onClose} title="Điều hướng" side="left">
            <MainNav mobile onNavigate={onClose} />
        </Drawer>
    );
}
