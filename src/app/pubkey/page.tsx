import { Inter, Fira_Code } from "next/font/google";
import Showcase from "./Showcase";

const inter = Inter({ subsets: ["latin"], variable: "--pubkey-inter" });
const code = Fira_Code({ subsets: ["latin"], variable: "--pubkey-code" });

export const metadata = {
  title: "PubKey · Yamparala Playground",
  description: "Explore the PubKey desktop designs for managing Solana communities and Discord roles.",
};

export default function PubKey() {
  return <div className={inter.variable + " " + code.variable}><Showcase /></div>;
}
