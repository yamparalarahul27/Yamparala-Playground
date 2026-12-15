import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Telecom from "./Telecom";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--telecom-jakarta",
});
const inter = Inter({ subsets: ["latin"], variable: "--telecom-inter" });
export const metadata = {
  title: "Telecom AI · Yamparala Playground",
  description: "A guided telecom dashboard and AI assistant design prototype.",
};

export default function Page() {
  return (
    <div className={jakarta.variable + " " + inter.variable}>
      <Telecom />
    </div>
  );
}
