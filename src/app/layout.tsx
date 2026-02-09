import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://welcome-box.vercel.app'),
  title: {
    default: "Welcome Box | Корпоративный Мерч",
    template: "%s | Welcome Box"
  },
  description: "Система регистрации Welcome Box. Получите свой стартовый набор: худи, футболку, powerbank и другие бонусы.",
  openGraph: {
    title: "Welcome Box | Корпоративный Мерч",
    description: "Добро пожаловать в команду! Оформите получение своего Welcome Box.",
    url: '/',
    siteName: 'Welcome Box System',
    locale: 'ru_RU',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Welcome Box Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Welcome Box | Корпоративный Мерч",
    description: "Добро пожаловать в команду! Оформите получение своего Welcome Box.",
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
