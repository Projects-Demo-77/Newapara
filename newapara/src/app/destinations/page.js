import DestinationsIntro from "@/components/Destinations/DestinationsIntro";
import DestinationsContext from "@/components/Destinations/DestinationsContext";
import Markets from "@/components/Destinations/Markets";
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
  title: "Destinations | Apara Hotel Advisers",
  description: "Experience across different hotel markets helps connect local positioning, investment decisions and operational requirements.",
};

export default function DestinationsPage() {
  return (
    <>
      <DestinationsIntro />
      <DestinationsContext />
      <Markets />
      <CallToAction />
    </>
  );
}