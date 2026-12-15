import FitnessStudy from "./FitnessStudy";

export const metadata = {
  title: "Apple Fitness · Design Studies · Yamparala Playground",
  description: "Independent UI study by Yamparala Rahul. Original interface by Apple. Activity and workouts are simulated.",
};

export default function Page() {
  return <FitnessStudy localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST} />;
}
