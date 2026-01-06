import { Outfit, Ovo, Black_Ops_One } from "next/font/google";
import "./globals.css";

const outfit = Outfit({

  subsets: ["latin"],
  weight: ["400", "700"],
});

const ovo = Ovo({

  subsets: ["latin"],
  weight: ["400"],
});


const blackOps = Black_Ops_One({
  weight: "400",
  subsets: ["normal"],
  display: "swap",
});

export const metadata = {
  title: "DIVEVORA",
  description: "Divevora - Explore the Depths with Us",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.className} ${ovo.className} ${blackOps.className}`}>
        {children}
      </body>
    </html>
  );
}
