// app/layout.js
import "./globals.css";
import Link from "next/link";
import { CartProvider } from "../context/CartContext";
import { AuthProvider } from "../context/AuthContext";
import AdminLink from "./components/AdminLink"; // <--- make sure this path is correct

export const metadata = {
  title: "Dad's Furniture",
  description: "Premium furniture & custom designs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <header className="df-header">
              <head>
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" href="/favicon.png" type="image/png" />
</head>

              <div className="df-header-inner">

                {/* BRAND */}
                <div className="df-brand">
                  <div className="df-logo">DF</div>
                  <div>
                    <div className="df-title">Dad's Furniture</div>
                    <div className="df-sub">Elegance • Craftsmanship • Comfort</div>
                  </div>
                </div>

                {/* NAVIGATION */}
                <nav className="df-nav">
                  <Link href="/" className="df-link">Home</Link>
                  <Link href="/products" className="df-link">Browse</Link>
                  <Link href="/custom-request" className="df-link">Custom Request</Link>
                  <Link href="/cart" className="df-link df-link-primary">Cart</Link>

                  {/* CLIENT-CONTROLLED ADMIN LINK */}
                  <AdminLink />
                </nav>
              </div>
            </header>

            <main>{children}</main>

            <footer className="df-footer">
              <div className="df-footer-inner">
                <div>© {new Date().getFullYear()} Dad’s Furniture</div>
                <div>Handcrafted Quality — Built to Last</div>
              </div>
            </footer>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
