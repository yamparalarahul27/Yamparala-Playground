import { Inter, Poppins } from "next/font/google";
import Embark from "./Embark";

const inter = Inter({ subsets: ["latin"], variable: "--emb-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--emb-pop",
});
export const metadata = { title: "Embark · Yamparala Playground" };

export default function Page() {
  return (
    <div className={inter.variable + " " + poppins.variable}>
      <Embark localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST} />
    </div>
  );
}
