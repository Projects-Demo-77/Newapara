import TeamIntro from "@/components/Team/TeamIntro";
import LeadershipRoster from "@/components/Team/LeadershipRoster";

export const metadata = {
  title: "Our Team | Apara Hotel Advisers",
  description: "Commercial, operational, advisory and technical expertise, brought together around the objectives of ownership.",
};

export default function OurTeamPage() {
  return (
    <>
      <TeamIntro />
      <LeadershipRoster />
    </>
  );
}