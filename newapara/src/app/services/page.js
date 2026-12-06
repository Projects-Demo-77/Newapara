import ServicesIntro from "@/components/Services/ServicesIntro";
import HotelAdvisory from "@/components/Services/HotelAdvisory";
import HotelDesign from "@/components/Services/HotelDesign";
import HotelManagement from "@/components/Services/HotelManagement";
import HotelAssetManagement from "@/components/Services/HotelAssetManagement";
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
  title: "Our Services | Apara Hotel Advisers",
  description: "Four connected disciplines. A single ownership perspective. Support across the lifecycle of your hospitality investment.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <HotelAdvisory />
      <HotelDesign />
      <HotelManagement />
      <HotelAssetManagement />
      <CallToAction />
    </>
  );
}