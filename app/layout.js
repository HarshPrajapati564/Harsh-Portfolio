import Providers from "../components/Providers";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/globals.css";

export const metadata = {
  title: "Harsh Prajapati - Full Stack Developer",
  description:
    "Portfolio of Harsh Prajapati — Full Stack Developer at Geminex Technologies. React, Next.js, and production web apps.",
  keywords: [
    "full stack developer",
    "react developer",
    "next.js",
    "harsh prajapati",
    "portfolio",
  ],
  authors: [{ name: "Harsh Prajapati" }],
  openGraph: {
    title: "Harsh Prajapati - Full Stack Developer",
    description: "Full Stack Developer portfolio — React, Next.js, live projects.",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-[#050505] text-[#f0f0f0] antialiased">
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
