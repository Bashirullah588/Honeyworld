import type { Metadata } from "next";
import { getSetupIssues, siteUrl } from "@/scripts/setup-config.cjs";
import "./globals.css";
import { AuthProvider } from "../app/components/auth-provider";
import { Navbar } from "../app/components/navbar";
import { Footer } from "../app/components/footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "NATURAL HONEY AND DRY FRUITS",
    template: "%s • NATURAL HONEY AND DRY FRUITS",
  },
  description: "NATURAL HONEY AND DRY FRUITS — pure honey and carefully selected dry fruits, delivered with care.",
  applicationName: "NATURAL HONEY AND DRY FRUITS",
  keywords: [
    "NATURAL HONEY AND DRY FRUITS",
    "Natural Honey",
    "Pure Honey",
    "Raw Honey",
    "Honey Products",
    "Dry Fruits",
    "Honey",
    "Pakistan",
    "Online Store",
  ],
  metadataBase: siteUrl(process.env.NEXT_PUBLIC_SITE_URL), // change to your real domain later
  icons: {
    icon: "/honey-dry-fruits.jpg",
    shortcut: "/honey-dry-fruits.jpg",
    apple: "/apple-touch-icon.png", // optional (add in /public if you want)
  },
  openGraph: {
    title: "NATURAL HONEY AND DRY FRUITS",
    description: "Pure honey and carefully selected dry fruits delivered with care.",
    type: "website",
    siteName: "NATURAL HONEY AND DRY FRUITS",
    images: [
      {
        url: "/og.png", // optional (add in /public if you want)
        width: 1200,
        height: 630,
        alt: "NATURAL HONEY AND DRY FRUITS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NATURAL HONEY AND DRY FRUITS",
    description: "Pure honey and carefully selected dry fruits delivered with care.",
    images: ["/og.png"], // optional
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (getSetupIssues().length) {
    return <html lang="en"><body className="min-h-dvh bg-slate-50 antialiased">{children}</body></html>;
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="honey-body flex min-h-dvh flex-col bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 antialiased">
        <AuthProvider>
          {/* Sticky Navbar lives outside the main container */}
          <Navbar />

          {/* Page wrapper */}
          <div className="store-shell mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
            {/* Main content */}
            <main className="store-content min-w-0 flex-1 py-5 sm:py-8 lg:py-10">
              {/* soft card-like container */}
              <div className="min-w-0">
                {children}
              </div>
            </main>

            {/* Footer should be outside children so it doesn't repeat per page */}
          </div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}

