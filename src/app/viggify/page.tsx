import { Poppins } from "next/font/google";
import Viggify from "./Viggify";

const poppins = Poppins({
  variable: "--viggify",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
export const metadata = { title: "Viggify · Yamparala Playground" };

export default function Page() {
  return <Viggify font={poppins.variable} />;
}
