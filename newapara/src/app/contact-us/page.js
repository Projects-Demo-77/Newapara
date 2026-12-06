import Calltoaction from "@/components/Contact/Calltoaction";
import ContactIntro from "@/components/Contact/ContactIntro";
import ContactSection from "@/components/Contact/ContactSection";

export const metadata = {
  title: "Contact Us | Apara Hotel Advisers",
  description: "Whether you are reviewing performance, considering an operator or planning a development, the conversation starts with your objectives.",
};

export default function ContactUsPage() {
  return (
    <>
      <ContactIntro />
      <ContactSection />
      <Calltoaction />
      
    </>
  );
}