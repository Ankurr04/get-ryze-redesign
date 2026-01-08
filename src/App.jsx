import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DashboardPreview from "./components/DashboardPreview";
import TrustedBy from "./components/TrustedBy";
import WallOfLove from "./components/WallOfLove";
import AutonomousAIMarketer from "./components/AutonomousAIMarketer";
import AuditCTA from "./components/AuditCTA";
import FinalCTA from "./components/FinalCTA";

export default function App() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Navbar />
      <Hero />
      <DashboardPreview />
      <TrustedBy />
      <WallOfLove />
      <AutonomousAIMarketer />
      <AuditCTA />
      <FinalCTA />
    </div>
  );
}
