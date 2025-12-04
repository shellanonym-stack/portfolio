import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AnimatedCursor from "@/components/AnimatedCursor";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "Agung - Portfolio",
    description: "Portfolio showcasing creative work and technical expertise",
    keywords: ["portfolio", "frontend development", "design graphics", "digital marketing", "it support", "ads management"],
    authors: [{ name: "Agung" }],
    openGraph: {
        title: "Agung - Portfolio",
        description: "Portfolio showcasing creative work and technical expertise",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={inter.variable}>
            <body className={inter.className}>
                <AnimatedCursor />
                {children}
            </body>
        </html>
    );
}
