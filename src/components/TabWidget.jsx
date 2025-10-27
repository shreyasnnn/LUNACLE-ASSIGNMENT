import { useState } from "react";

const TabWidget = () => {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "experiences", label: "Experiences" },
    { id: "recommended", label: "Recommended" },
  ];

  const content = {
    about: `Hello! I'm Shreyas, a software engineering student based in Chikkamagaluru, Karnataka, focused on building user‑centric products with React, TypeScript, and modern backends. I enjoy learning fast, experimenting with new tech, and shipping meaningful solutions.\n\nRecently, I’ve worked on AI‑enabled grading systems, data‑driven frontends, and real‑time apps. Outside coding, I iterate on UX details, performance, and accessibility to make interfaces feel smooth across devices.`,

    experiences: `Highlights:\n• Built ToboGrade AI — a full‑stack automated tobacco leaf grading system using React, FastAPI, and Supabase with image uploads, client‑side preprocessing, history, search, and real‑time dashboards.\n• Implemented TensorFlow‑based classification for multi‑grade predictions with confidence scores; delivered a 95 Lighthouse performance score.\n• Created a data‑driven portfolio in React + Tailwind + TypeScript with atomic design and Storybook; 97 Lighthouse performance.\n• Shipped PingMe — a React Native (Expo) chat app with Firebase auth/storage/DB, Google login, typing indicators, online status, and media uploads.\n• Strengths: React, Tailwind, TypeScript, FastAPI, Supabase, Firebase, Vite, Git/GitHub.`,

    recommended: `Resources I recommend:\n• React & TypeScript patterns — keep components reusable and prop‑driven; document with Storybook for scale.\n• Performance & Accessibility — aim for 95+ Lighthouse, add keyboard support and ARIA on interactive controls.\n• Cloud backends — Supabase/Firebase for auth, storage, and real‑time features to iterate quickly.\n\nIf you'd like to see demos: ToboGrade AI (full‑stack with TensorFlow), Portfolio (atomic design + Storybook), and PingMe (RN + Firebase).`,
  };

  return (
    <div className="bg-[#363C43] rounded-[18px] p-6 shadow-[5px_5px_15px_rgba(0,0,0,0.5)]">
      {/* Help Icon */}
      <div className="flex justify-start mb-6">
        <div className="w-6 h-6 bg-[#171717] rounded-full flex items-center justify-center text-[#A3ADB2] text-xs font-semibold cursor-pointer hover:bg-[#252525] transition-colors">
          ?
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-[#171717] rounded-[23px] p-1 flex gap-1 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-6 py-3.5 rounded-[18px] font-medium text-sm transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-[#28292F] text-white shadow-[0_0_20px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(0,0,0,0.3)]"
                : "bg-transparent text-[#A3ADB2] hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="text-[#969696] text-sm leading-relaxed max-h-[180px] overflow-y-auto pr-2 scrollbar-custom">
        {content[activeTab]}
      </div>
    </div>
  );
};

export default TabWidget;
