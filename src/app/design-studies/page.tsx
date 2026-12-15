import ProjectGrid from "@/components/ProjectGrid";

export const metadata = {
  title: "Design Studies · Yamparala Playground",
  description: "Independent interface studies by Yamparala Rahul.",
  alternates: { canonical: "/design-studies" },
};

export default function DesignStudies() {
  return <ProjectGrid studies />;
}
