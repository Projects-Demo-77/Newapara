import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import FooterMinimal from "@/components/Footer/FooterMinimal";

// Heading font (same as before)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

// Body font (same as before)
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

// Default page title and description (SEO)
export const metadata = {
  title: "Apara Hotel Advisers",
  description: "Strategic insight. Operational expertise. Lasting value.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <Header />
        {children}
        <FooterMinimal />
      </body>
    </html>
  );
}