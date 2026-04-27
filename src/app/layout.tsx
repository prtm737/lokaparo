import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { SiteSettingsProvider } from "@/components/providers/SiteSettingsProvider";

import { ToastProvider } from "@/components/ui/Toast";
import { CartProvider } from "@/components/providers/CartProvider";
import { DynamicFavicon } from "@/components/providers/DynamicFavicon";
import { CustomScripts, FooterScripts } from "@/components/providers/CustomScripts";
import { WhatsAppButton } from "@/components/storefront/WhatsAppButton";
import { Toaster } from 'react-hot-toast';

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "600"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

const notoSerif = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "600"],
  variable: "--font-noto-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lokaparo.com'),
  title: "Lokaparo | From Assam’s Heart to Your Heritage",
  description: "Explore our full collection of handcrafted Assamese heritage textiles and jewellery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${cormorant.variable} ${dmSans.variable} ${notoSerif.variable} font-sans`}>
        <AuthProvider>
          <SiteSettingsProvider>
            <CartProvider>
              <DynamicFavicon />
              <CustomScripts />
              <WhatsAppButton />
              <ToastProvider>
                <Toaster 
                  position="bottom-right"
                  toastOptions={{
                    style: {
                      background: '#FDFCFB',
                      color: '#4A3728',
                      border: '1px solid #EAE4D9',
                      fontFamily: 'var(--font-dm-sans)',
                      fontSize: '14px',
                    },
                    success: {
                      iconTheme: {
                        primary: '#B8860B',
                        secondary: '#FDFCFB',
                      },
                    },
                  }}
                />
                {children}
              </ToastProvider>
              <FooterScripts />
            </CartProvider>
          </SiteSettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
