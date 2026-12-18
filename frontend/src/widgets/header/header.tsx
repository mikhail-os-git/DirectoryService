import AppNavigation, {
    IAppNavigationProps,
} from "@/shared/components/app/app-navigation/app-navigation";
import { SidebarTrigger } from "@/shared/ui/sidebar";

export const NAVIGATION_CONFIG: IAppNavigationProps = {
    items: [
        {
            hasTrigger: true,
            title: "Todo",
            ulProps: {
                className: "w-96",
            },
            elements: [
                {
                    title: "Tasks",
                    href: "/playground",
                    description: <span>Plan your work</span>,
                },
            ],
        },
    ],
};

export default function Header() {
    return (
        <header className="flex h-14 w-full items-center border-b px-4">
            <SidebarTrigger className="md:hidden" />
            <AppNavigation {...NAVIGATION_CONFIG} />
        </header>
    );
}
