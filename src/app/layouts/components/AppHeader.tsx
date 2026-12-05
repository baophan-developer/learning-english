import { useState } from "react";
import { FiBookOpen, FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";
import { APP_INFO } from "@/app/config/appInfo";
import { ROUTES } from "@/app/router/routes";
import { Button, Divider } from "@/shared/components/ui";
import { MainNav } from "./MainNav";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { ThemeToggle } from "./ThemeToggle";
import { UserMenu } from "./UserMenu";

export function AppHeader() {
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    return (
        <header className="border-b border-outline-variant bg-surface-container-lowest">
            <div className="mx-auto flex min-h-16 max-w-workspace items-center gap-gutter-md px-page-margin py-gutter-sm">
                <Link
                    to={ROUTES.home}
                    aria-label={`${APP_INFO.name} — ${APP_INFO.tagline}`}
                    className="flex min-w-0 shrink-0 items-center gap-gutter-sm rounded-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    <span className="inline-flex size-10 items-center justify-center rounded-default bg-primary text-on-primary">
                        <FiBookOpen aria-hidden="true" className="size-5" />
                    </span>
                    <span className="hidden min-w-0 sm:grid">
                        <span className="truncate font-serif text-title-lg text-on-surface">
                            {APP_INFO.name}
                        </span>
                        <span className="truncate text-body-sm text-on-surface-variant">
                            {APP_INFO.tagline}
                        </span>
                    </span>
                </Link>

                <Divider orientation="vertical" className="hidden h-8 lg:block" />
                <div className="hidden min-w-0 flex-1 lg:block">
                    <MainNav />
                </div>

                <div className="ml-auto flex shrink-0 items-center gap-gutter-sm">
                    <ThemeToggle />
                    <Divider orientation="vertical" className="hidden h-8 lg:block" />
                    <Button
                        type="button"
                        variant="transparent"
                        aria-label="Mở điều hướng"
                        aria-expanded={mobileNavOpen}
                        onClick={() => setMobileNavOpen(true)}
                        className="min-w-10 px-gutter-sm lg:hidden"
                    >
                        <FiMenu aria-hidden="true" className="size-5" />
                    </Button>
                    <UserMenu />
                </div>
            </div>
            <MobileNavDrawer
                open={mobileNavOpen}
                onClose={() => setMobileNavOpen(false)}
            />
        </header>
    );
}
