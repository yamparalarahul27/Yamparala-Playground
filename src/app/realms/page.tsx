import { Inter } from "next/font/google";
import Realms from "./Realms";

const inter = Inter({ subsets: ["latin"], variable: "--realms-inter" });

export const metadata = {
  title: "Realms · Yamparala Playground",
  description: "Explore the Realms desktop designs for DAO governance.",
};

export default function Page() {
  return <div className={inter.variable}><Realms /></div>;
}
