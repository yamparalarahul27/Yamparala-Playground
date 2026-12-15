import { Inter, Roboto, Jost, Koulen, Montserrat } from "next/font/google";
import CheckIn from "./CheckIn";

const inter = Inter({subsets:["latin"],variable:"--inter"});
const roboto = Roboto({subsets:["latin"],variable:"--roboto"});
const jost = Jost({subsets:["latin"],variable:"--jost"});

const koulen = Koulen({subsets:["latin"],weight:"400",variable:"--koulen"});
const mont = Montserrat({subsets:["latin"],variable:"--mont"});

export const metadata = {
  title: "Synclo CheckIn · Yamparala Playground",
  description: "An interactive mobile design concept with simulated visits and lab reports.",
};

export default function Page(){
  return <div className={[inter.variable,roboto.variable,jost.variable,koulen.variable,mont.variable].join(" ")}>
    <CheckIn localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST}/>
  </div>;
}
