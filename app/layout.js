import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "My App",
  description: "Login Signup App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />   {/* 👈 NAVBAR HERE */}
        {children}
      </body>
    </html>
  );
}
