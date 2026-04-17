import { Playfair_Display, Inter, Poppins } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const poppins = Poppins({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "BrewMind AI Café | AI-Powered Café Experience",
  description:
    "Discover handcrafted beverages, AI-curated recommendations, and a café experience that knows you. Every sip, perfectly personalized.",
  keywords: "café, coffee, AI, chatbot, menu, recommendations, BrewMind",
  openGraph: {
    title: "BrewMind AI Café",
    description: "AI-powered café experience with smart recommendations",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg">{children}</body>
    </html>
  );
}
