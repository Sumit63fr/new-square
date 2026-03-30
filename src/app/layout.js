import { Inter_Tight } from "next/font/google";
import "./globals.css";
import Footer from "../components/Footer";



const intertight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});


export const metadata = {
  title: "Twenty Square",
  description: "A wonderful way to Transform your walls.",
  openGraph: {
    title: "Twenty Square",
    description: "A wonderful way to Transform your walls.",
    images: ["./Home.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${intertight.variable}  h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
