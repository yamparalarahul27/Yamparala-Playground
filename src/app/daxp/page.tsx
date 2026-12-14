import { Alexandria, Inter, Inter_Tight } from "next/font/google";
import DaxP from "./DaxP";

const alex = Alexandria({subsets:["latin"],variable:"--alex"});
const inter = Inter({subsets:["latin"],variable:"--dax-inter"});
const tight = Inter_Tight({subsets:["latin"],variable:"--tight"});

export const metadata = {
  title: "DaxP · Yamparala Playground",
  description: "An interactive mobile healthcare design prototype with sample data.",
};

export default function Page() {
  return <div className={[alex.variable,inter.variable,tight.variable].join(" ")}>
    <DaxP localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST}/>
  </div>;
}
