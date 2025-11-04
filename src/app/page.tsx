import ContentSections from "@/components/sections/ContentSections";
import HeroSection from "@/components/sections/HeroSection";
import TasksFeedbackSection from "@/components/sections/TasksFeedbackSection";
import Image from "next/image";

export default function Home() {
  return (
  <div>
     <HeroSection />
     <ContentSections />
     <TasksFeedbackSection />
  </div>
  );
}
