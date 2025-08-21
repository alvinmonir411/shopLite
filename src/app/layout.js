import { Toaster } from "react-hot-toast";
import Navbar from "./Components/Navber";
import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "ShopLite",
  description: "Simple Next.js 15 App with NextAuth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {" "}
          <Toaster position="top-right" />
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
