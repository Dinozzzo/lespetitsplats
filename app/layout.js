import { Anton, Manrope } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer/Footer";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "Les Petits Plats",
  description: "Découvrez nos recettes du quotidien, simples et délicieuses. Recherchez par ingrédient, appareil ou ustensile.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${anton.variable} ${manrope.variable}`}>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
