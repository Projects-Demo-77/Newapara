import NewBanner from "@/components/Home/NewBanner";
import BrandStrip from "@/components/Home/BrandStrip";
import Intro from "@/components/Home/Intro";
import Services from "@/components/Home/Services";
import Advantage from "@/components/Home/Advantage";
import Projects from "@/components/Home/Projects";
import People from "@/components/Home/People";
import CallToAction from "@/components/CallToAction/CallToAction";

// Page title and description for Google (replace with the final text)
export const metadata = {
  title: "Apara Hotel Advisers | Hospitality Advisory & Management",
  description: "Strategic insight. Operational expertise. Lasting value.",
};

export default function Home() {
  return (
    <>
      <NewBanner />
      <BrandStrip />
      <Intro />
      <Services />
      <Advantage />
      <Projects />
      <People />
      <CallToAction />
    </>
  );
}