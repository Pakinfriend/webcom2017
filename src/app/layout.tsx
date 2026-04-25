import "./globals.css";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { plusJakartaSans } from "@/utils/fonts";

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={plusJakartaSans.className}>
      <body className="min-h-screen flex flex-col">
        <div className="mb-8">
          <Navbar />
        </div>
        <main className="flex-1">{children}</main>
        <div className="mt-8">
          <Footer />
        </div>
      </body>
    </html>
  );
}
