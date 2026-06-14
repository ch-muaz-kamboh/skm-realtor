import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "SKM Realtor | Your Trusted Real Estate Partner",
  description:
    "Discover exceptional properties with SKM Realtor. Browse luxury homes, apartments, and villas for sale and rent. Your dream property awaits.",
  keywords: "real estate, properties, homes, villas, apartments, SKM Realtor",
  openGraph: {
    title: "SKM Realtor | Your Trusted Real Estate Partner",
    description:
      "Discover exceptional properties with SKM Realtor. Browse luxury homes, apartments, and villas for sale and rent.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
