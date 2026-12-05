import { Link } from "react-router-dom";
import { APP_INFO } from "@/app/config/appInfo";

export function AppFooter() {
    return (
        <footer className="border-t border-outline-variant bg-surface-container-lowest px-page-margin py-gutter-md text-body-sm text-on-surface-variant">
            <div className="mx-auto flex max-w-workspace flex-col items-center justify-between gap-gutter-sm text-center lg:flex-row lg:text-left">
                <p>
                    {APP_INFO.name} · Phiên bản {APP_INFO.version} ·{" "}
                    {APP_INFO.footerDescription}
                </p>
                <nav
                    aria-label="Liên kết chân trang"
                    className="flex flex-wrap justify-center gap-x-gutter-md gap-y-gutter-xs"
                >
                    {APP_INFO.footerLinks.map((item) => (
                        <span key={item.label}>
                            {"to" in item && item.to ? (
                                <Link
                                    to={item.to}
                                    className="underline-offset-2 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                item.label
                            )}
                        </span>
                    ))}
                </nav>
            </div>
        </footer>
    );
}
