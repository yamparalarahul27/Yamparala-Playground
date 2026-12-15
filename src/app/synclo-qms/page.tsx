import { Inter, Mulish, Poppins, Roboto, IBM_Plex_Sans } from "next/font/google";
import QMS from "./QMS";

const inter = Inter({subsets:["latin"],variable:"--inter"});
const mulish = Mulish({subsets:["latin"],variable:"--mulish"});
const poppins = Poppins({subsets:["latin"],weight:["400","500","600","700"],variable:"--poppins"});
const roboto = Roboto({subsets:["latin"],variable:"--roboto"});
const plex = IBM_Plex_Sans({subsets:["latin"],weight:["400","500","600","700"],variable:"--plex"});
export const metadata = {
  title: "Synclo QMS · Yamparala Playground",
  description: "A tablet interface demo with simulated clinic queues and consultations.",
};
export default function Page(){
  return <div className={[inter,mulish,poppins,roboto,plex].map(font=>font.variable).join(" ")}><QMS/></div>;
}
