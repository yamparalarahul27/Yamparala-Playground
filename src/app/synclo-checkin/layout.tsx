import { Inter, Roboto, Jost, Koulen, Montserrat, Berkshire_Swash, IBM_Plex_Sans } from "next/font/google";
import type {ReactNode} from "react";

const inter = Inter({subsets:["latin"],variable:"--inter"});
const roboto = Roboto({subsets:["latin"],variable:"--roboto"});
const jost = Jost({subsets:["latin"],variable:"--jost"});

const koulen = Koulen({subsets:["latin"],weight:"400",variable:"--koulen"});
const mont = Montserrat({subsets:["latin"],variable:"--mont"});

const swash = Berkshire_Swash({subsets:["latin"],weight:"400",variable:"--swash"});
const plex = IBM_Plex_Sans({subsets:["latin"],weight:["400","500","600","700"],variable:"--plex"});

export const metadata = {
  title: "Synclo CheckIn · Yamparala Playground",
  description: "An interactive mobile design concept with simulated visits and lab reports.",
};

export default function Layout({children}:{children:ReactNode}){
  return <div className={[inter.variable,roboto.variable,jost.variable,koulen.variable,mont.variable,swash.variable,plex.variable].join(" ")}>
    {children}
  </div>;
}
