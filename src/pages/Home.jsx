import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WallOfLove from "../components/WallOfLove";
import AuditCTA from "../components/AuditCTA";
import FinalCTA from "../components/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WallOfLove />
      <AuditCTA />
      <FinalCTA />
    </>
  );
}
