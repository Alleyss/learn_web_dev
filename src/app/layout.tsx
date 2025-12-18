import Navbar from "@/components/Navbar";
import { Providers } from "@/components/providers";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "TypeDev 2.0",
    description: "Learn Web Development by Typing",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <Providers>
                    <div className="flex flex-col h-screen">
                        <Navbar />
                        <main className="flex-1 overflow-hidden">
                            {children}
                        </main>
                    </div>
                </Providers>
            </body>
        </html>
    );
}
