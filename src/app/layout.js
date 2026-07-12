import "./globals.css";
import Navbar from "@/components/navbar";

export const metadata = {
  title: "My Portfolio",
  description: "Next.js Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-8">
          {children}
        </main>
      </body>
    </html>
  );
}