import AboutIntro from "@/components/About/AboutIntro";
import WhoWeAre from "@/components/About/WhoWeAre";
import OurJourney from "@/components/About/OurJourney";
import CallToAction from "@/components/CallToAction/CallToAction";



export const metadata = {
  title: "About Apara | Apara Hotel Advisers",
  description: "Hospitality expertise that brings investment objectives, operational realities and the long-term potential of an asset into focus.",
};

export default function AboutUs() {
  return (
    <>
      <AboutIntro />
      <WhoWeAre />
      <OurJourney />
      <CallToAction />
    </>
  );
}