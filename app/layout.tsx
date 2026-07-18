import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Oulech",
    template: "%s | Oulech",
  },

  description:
    "Réflexions, leadership, santé publique, innovation et exécution des priorités.",

  metadataBase: new URL("https://oulech.com"),

  icons: {
    icon: "/branding/oulech-favicon.png",
    apple: "/branding/oulech-favicon.png",
  },

  openGraph: {
    title: "Oulech",
    description:
      "Réflexions, leadership, santé publique, innovation et exécution des priorités.",
    images: ["/branding/social-preview.png"],
  },

  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
