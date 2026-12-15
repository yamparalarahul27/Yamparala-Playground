import { Roboto, Bebas_Neue } from "next/font/google";
const roboto = Roboto({subsets:["latin"],variable:"--roboto"});
const bebas = Bebas_Neue({subsets:["latin"],weight:"400",variable:"--bebas"});
import Netflix from "./Netflix";

export const metadata = {
  title: "Netflix · Design Studies · Yamparala Playground",
  description: "Independent UI study by Yamparala Rahul. Original interface by Netflix. Playback and downloads are simulated.",
};

export default function Page() {
  return <div className={roboto.variable + " " + bebas.variable}><Netflix localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST} /></div>;
}
