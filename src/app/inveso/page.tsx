import { Roboto } from "next/font/google";
import Inveso from "./Inveso";

const roboto = Roboto({ subsets: ["latin"] });

export const metadata = { title: "Inveso · Yamparala Playground" };

export default function Page() {
  return <Inveso font={roboto.className} localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST} />;
}
