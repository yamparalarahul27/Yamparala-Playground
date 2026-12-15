import { Inter, Roboto, Jost } from "next/font/google";
import CheckIn from "./CheckIn";

const inter = Inter({subsets:["latin"],variable:"--inter"});
const roboto = Roboto({subsets:["latin"],variable:"--roboto"});
const jost = Jost({subsets:["latin"],variable:"--jost"});

export const metadata = {
  title: "Synclo CheckIn · Yamparala Playground",
  description: "An interactive mobile design concept with simulated visits and lab reports.",
};

export default function Page(){
  return <div className={[inter.variable,roboto.variable,jost.variable].join(" ")}>
    <CheckIn localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST}/>
  </div>;
}
