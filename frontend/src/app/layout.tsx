import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/shared/lib/utils";
import Header from "@/widgets/header/header";
import MainSidebar from "@/widgets/main-sidebar/main-sidebar";
import { queryClient } from "@/shared/api/clients/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Directory Service",
    description: "Admin Space - Directory Service",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={cn("h-full antialiased font-sans dark", inter.variable, geistMono.variable)}
        >
            <body className="min-h-full flex flex-col">
                <Providers>
                    <MainSidebar>
                        <Header />
                        <main className="mx-auto w-full max-w-5xl p-4">{children}</main>
                    </MainSidebar>
                </Providers>
            </body>
        </html>
    );
}
