import { Inter, K2D, Lato } from "next/font/google";
import FinFold from "./FinFold";

const inter = Inter({ subsets: ["latin"], variable: "--ff-inter" });
const logo = K2D({ subsets: ["latin"], weight: "700", variable: "--ff-logo" });
const lato = Lato({ subsets: ["latin"], weight: ["400","700"], variable: "--ff-lato" });

export const metadata = {
  title: "FinFold · Yamparala Playground",
  description: "Explore the FinFold portfolio dashboard, allocation charts and Jin assistant.",
};

export default function Page() {
  return <div className={[inter.variable, logo.variable, lato.variable].join(" ")}><FinFold /></div>;
}
