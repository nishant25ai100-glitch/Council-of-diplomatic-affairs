/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CommitteesList from "./components/CommitteesList";
import ScheduleTimeline from "./components/ScheduleTimeline";
import TeamList from "./components/TeamList";
import Footer from "./components/Footer";
import WebsiteBackground from "./components/WebsiteBackground";
import { CONFIG } from "./data";

export default function App() {

  const handleOpenRegister = () => {
    window.open(
      CONFIG.registrationUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleOpenRegisterForCommittee = (_committeeName: string) => {
    window.open(
      CONFIG.registrationUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans selection:bg-brand-gold selection:text-black relative">

      <WebsiteBackground />

      <Navbar onOpenRegister={handleOpenRegister} />

      <main className="relative z-10">

        <Hero onOpenRegister={handleOpenRegister} />

        <About onOpenRegister={handleOpenRegister} />

        <CommitteesList
          onOpenRegisterForCommittee={handleOpenRegisterForCommittee}
        />

        <ScheduleTimeline />

        <TeamList />

      </main>

      <Footer onOpenRegister={handleOpenRegister} />

    </div>
  );
}