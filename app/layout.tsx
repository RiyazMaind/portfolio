import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";

const heading = Red_Hat_Display({ subsets: ["latin"], variable: "--font-heading" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

export const viewport: Viewport = {
  themeColor: "#030d26",
};

export const metadata: Metadata = {
  title: "Riyaz Maind | Software Developer, Computer Vision and Data Science",
  description: "Riyaz Maind is a software developer in Latur, India, building computer vision applications, backend APIs and machine learning models with Python, PyTorch, OpenCV and Node.js.",
  keywords: ["Riyaz Maind", "Software Developer", "Computer Vision", "Machine Learning", "Backend Development", "Data Science", "Python", "PyTorch", "OpenCV", "Node.js"],
  authors: [{ name: "Riyaz Maind" }],
  creator: "Riyaz Maind",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://riyazmaind-portfolio.vercel.app",
    title: "Riyaz Maind | Software Developer, Computer Vision and Data Science",
    description: "Riyaz Maind is a software developer in Latur, India, building computer vision applications, backend APIs and machine learning models with Python, PyTorch, OpenCV and Node.js.",
    siteName: "Riyaz Maind Portfolio",
    images: [
      {
        url: "https://riyazmaind-portfolio.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Riyaz Maind, software developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@riyazmaind",
    title: "Riyaz Maind | Software Developer, Computer Vision and Data Science",
    description: "Riyaz Maind is a software developer in Latur, India, building computer vision applications, backend APIs and machine learning models with Python, PyTorch, OpenCV and Node.js.",
    images: ["https://riyazmaind-portfolio.vercel.app/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://riyazmaind-portfolio.vercel.app",
  },
  other: {
    "msapplication-TileColor": "#030d26",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${text.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
