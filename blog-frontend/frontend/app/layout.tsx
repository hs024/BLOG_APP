import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer"

const inter = Inter({ subsets: ["latin"], weight: ["300","400","600","700"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["400","600"] });

export const metadata = {
  title: "Blog",
  description: "Strapi + Next.js blog",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
  className={`${inter.className} ${poppins.className} min-h-screen text-white relative overflow-x-hidden`}
>
  {/* Background Layer */}
  <div
    className="fixed top-0 inset-0 -z-10 bg-[url('/background.svg')] bg-cover bg-center bg-no-repeat opacity-80 bg-fixed"
  />

  <Navbar />
  <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
  <Footer />
</body>

    </html>
  );
}
