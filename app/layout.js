import { Inter, Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "aos/dist/aos.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"]
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "700", "900"]
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const metadata = {
  title: "TechCo — We Build. Businesses Grow.",
  description: "Websites, AI Automation, ERP, LMS, and Mobile Apps.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className={`font-inter bg-[var(--cream)] text-[var(--text)] overflow-x-hidden min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
