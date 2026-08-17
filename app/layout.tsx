import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("x-forwarded-host") || incoming.get("host") || "localhost:4197";
  const protocol = incoming.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const image = new URL("/og.png", origin).toString();

  return {
    metadataBase: new URL(origin),
    title: "NŌRRA — Red Study",
    description: "Редакционная fashion-история о смелом цвете, чистой форме и новой коллекции NŌRRA.",
    openGraph: {
      title: "NŌRRA — Red Study / Collection 26",
      description: "Красный как состояние. Новая редакционная история NŌRRA.",
      type: "website",
      images: [{ url: image, width: 1733, height: 909, alt: "NŌRRA — Red Study / Collection 26" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "NŌRRA — Red Study / Collection 26",
      description: "Красный как состояние. Новая редакционная история NŌRRA.",
      images: [image],
    },
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
