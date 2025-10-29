
import "./globals.css";
import { Outfit, Ovo } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"], weight: ["400", "500", "600", "700"]
});
const ovo = Ovo({
  subsets: ["latin"], weight: ["400"]
});



export const metadata = {
  title: "Wisdom Portfolio",
  description: "Created with NEXT JS 16",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: '/icon.png',
    },
  },
}
  


export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body suppressHydrationWarning
        className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
