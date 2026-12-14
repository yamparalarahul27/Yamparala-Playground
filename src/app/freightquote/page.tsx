import { Inter } from "next/font/google";
import FreightQuote from "./FreightQuote";

const inter = Inter({ subsets: ["latin"], variable: "--freight-inter" });

export const metadata = {
  title: "FreightQuote · Yamparala Playground",
  description: "Walk through a sample air and ocean freight quote.",
};

export default function Page() {
  return (
    <div className={inter.variable}>
      <FreightQuote />
    </div>
  );
}
