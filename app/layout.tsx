import type { Metadata } from "next";
import { coupleNames, invitation } from "../invitation";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource-variable/inter";
import "@fontsource/noto-naskh-arabic/arabic-500.css";
import "./globals.css";

const vercelHost = process.env.VERCEL_ENV === "preview"
  ? process.env.VERCEL_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const metadataBase = new URL(process.env.INVITATION_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"));
const title = `${invitation.title} | ${coupleNames}`;
const description = `You are warmly invited to the ${invitation.ceremony.label} ceremony of ${coupleNames}.`;

export const metadata: Metadata = {
  metadataBase,
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_PK",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/opengraph-image", alt: title }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
