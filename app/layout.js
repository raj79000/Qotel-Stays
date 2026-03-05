import { Elsie, Montserrat } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css'
import "swiper/css";
import "swiper/css/effect-coverflow";
import "./globals.css";



const elsie = Elsie({
  weight: ['400', '900'],
  subsets: ['latin'],
  variable: '--font-elsie',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata = {
  title: "Qotel Stays Home - Qotel Stays",
  description: "Luxurious Accommodations · Plush bedding & stylish interiors · In-room dining options · High-speed Wi-Fi & smart TVs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${elsie.variable} ${montserrat.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
