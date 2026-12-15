import { Inter, Roboto, Poppins, Montserrat, Bebas_Neue, Berkshire_Swash } from "next/font/google";
import Patient from "./Patient";

const inter = Inter({subsets:["latin"],variable:"--inter"});
const roboto = Roboto({subsets:["latin"],variable:"--roboto"});
const poppins = Poppins({subsets:["latin"],weight:["400","500","600","700"],variable:"--poppins"});
const mont = Montserrat({subsets:["latin"],variable:"--mont"});
const bebas = Bebas_Neue({weight:"400",subsets:["latin"],variable:"--bebas"});
const swash = Berkshire_Swash({subsets:["latin"],weight:"400",variable:"--swash"});
export const metadata = {
  title: "Synclo Patient · Yamparala Playground",
  description: "Interactive design demo of hospital visits, reports and appointments. All consultations and symptom examples are simulated.",
};
export default function Page(){
  return <div className={[inter,roboto,poppins,mont,bebas,swash].map(font=>font.variable).join(" ")}>
    <Patient localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST}/>
  </div>;
}
