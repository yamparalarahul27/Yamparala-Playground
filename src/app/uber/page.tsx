import { Inter } from "next/font/google";
import UberStudy from "./UberStudy";

const inter = Inter({ subsets: ["latin"], variable: "--uber-inter" });

export const metadata = {
  title: "Uber · Design Studies · Yamparala Playground",
  description:
    "Independent UI replication by Yamparala Rahul. Original product design by Uber. All rides and payments are simulated.",
};

export default function Page() {
  return (
    <div className={inter.variable}>
      <UberStudy localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST} />
    </div>
  );
}
