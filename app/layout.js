import Providers from "../components/Providers";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/globals.css";

export const metadata = {
  title: "Harsh Prajapati - Frontend Developer Portfolio",
  description:
    "Portfolio of Harsh Prajapati, a frontend developer with 3+ years of experience specializing in React.js, Next.js, and modern web technologies. Currently working at Edutor App.",
  keywords: [
    "frontend developer",
    "react developer",
    "next.js",
    "web developer",
    "portfolio",
    "harsh prajapati",
  ],
  authors: [{ name: "Harsh Prajapati" }],
  openGraph: {
    title: "Harsh Prajapati - Frontend Developer",
    description:
      "Portfolio of Harsh Prajapati, a frontend developer with 3+ years of experience.",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
