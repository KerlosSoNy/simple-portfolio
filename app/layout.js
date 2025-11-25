import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import LenisScroll from "@/components/lenis-scroll";
import Footer from "@/components/footer";

const poppins = Poppins({
    subsets: ["latin"],
    variable: "--font-poppins",
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

export const metadata = {
    title: "Kerlos Magdy | Front-End Developer",
    description:
        "Kerlos Magdy is a Front-End Developer specializing in React.js, Next.js, and modern UI/UX. I build high-performance, responsive, and visually stunning web applications.",
    appleWebApp: {
        title: "Kerlos Magdy",
    },
};
export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <LenisScroll />
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}