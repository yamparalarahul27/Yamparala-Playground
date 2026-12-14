import { Inter } from "next/font/google";
import TeamPuzzle from "./TeamPuzzle";

const inter = Inter({ subsets: ["latin"], variable: "--team-inter" });
export const metadata = {
  title: "Team Puzzle · Yamparala Playground",
  description: "Explore Team Puzzle’s task boards, calendar and project timeline.",
};

export default function Page() {
  return <div className={inter.variable}><TeamPuzzle /></div>;
}
