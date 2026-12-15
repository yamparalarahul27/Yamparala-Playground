import {
  Inter,
  Poppins,
  Roboto,
  IBM_Plex_Sans,
  Open_Sans,
  Montserrat,
} from "next/font/google";
import styles from "./pool.module.css";

const inter = Inter({ subsets: ["latin"], variable: "--cp-inter" });
const roboto = Roboto({ subsets: ["latin"], variable: "--cp-roboto" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--cp-poppins",
});
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: "400",
  variable: "--cp-plex",
});
const open = Open_Sans({ subsets: ["latin"], variable: "--cp-open" });
const mont = Montserrat({ subsets: ["latin"], variable: "--cp-mont" });

export const metadata = {
  title: "CryptoPool · Yamparala Playground",
  description: "Simulated payment and merchant screens. No live transactions.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={[
        styles.pool,
        inter.variable,
        roboto.variable,
        poppins.variable,
        plex.variable,
        open.variable,
        mont.variable,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
