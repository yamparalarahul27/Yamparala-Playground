import { Inter, Roboto, Poppins, Montserrat, Manrope, Berkshire_Swash } from "next/font/google";
import Doctor from "./Doctor";

const inter = Inter({subsets:["latin"],variable:"--inter"});
const roboto = Roboto({subsets:["latin"],variable:"--roboto"});
const poppins = Poppins({subsets:["latin"],weight:["400","500","600","700"],variable:"--poppins"});
const mont = Montserrat({subsets:["latin"],variable:"--mont"});
const manrope = Manrope({subsets:["latin"],variable:"--manrope"});
const swash = Berkshire_Swash({subsets:["latin"],weight:"400",variable:"--swash"});
export const metadata = {
  title: "Synclo Doctor · Yamparala Playground",
  description: "Interactive design demo of patient rounds, scheduling and referrals.",
};
export default function Page(){
  return <div className={[inter,roboto,poppins,mont,manrope,swash].map(font=>font.variable).join(" ")}>
    <Doctor localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST}/>
  </div>;
}
