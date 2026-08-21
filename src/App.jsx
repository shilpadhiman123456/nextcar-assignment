import { useEffect, useState } from "react";

import Hero from "./components/Hero/Hero";
import SideNavigation from "./components/SideNavigation/SideNavigation";
import bottom from "../src/assets/bottom.svg";

import { raceData } from "./data/raceData";

function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeLap, setActiveLap] = useState(3);
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    const rootElement = document.documentElement;
    rootElement.classList.toggle("dark", isDark);
    rootElement.style.colorScheme = isDark ? "dark" : "light";
  }, [isDark]);

  const currentRace = raceData[activeLap - 1];

  const handleHome = () => {
    setActiveTab("home");
  };

  const handleExploreTimeline = () => {
    setActiveTab("timeline");
  };

  const handleBack = () => {
    setActiveTab(null);
  };

  return (
    <div
      className={`nextcar-app-shell
        ${isDark ? "dark" : ""}
        h-[100dvh]
        w-full
        overflow-hidden
        bg-[var(--background)]
        transition-colors
        duration-300
      `}
    >
      <main
        className="nextcar-stage
          relative
          h-[100dvh]
          w-full
          overflow-hidden
          bg-[var(--background)]
          text-[var(--foreground)]
        "
      >
        <div className="nextcar-hero-layer">
          <Hero
          currentRace={currentRace}
          activeTab={activeTab}
          onBack={handleBack}
          isDark={isDark}
          setIsDark={setIsDark}
          />
        </div>

        <div className="nextcar-navigation-layer">
          <SideNavigation
          activeTab={activeTab}
          onHome={handleHome}
          onExploreTimeline={handleExploreTimeline}
          />
        </div>

        <img
          src={bottom}
          alt=""
          className="
            pointer-events-none
            absolute
            bottom-0
            left-0
            z-[20]
            h-auto
            w-full
          "
        />
      </main>
    </div>
  );
}

export default App;
