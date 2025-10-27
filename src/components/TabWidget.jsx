import { useState } from "react";

const TabWidget = () => {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "experiences", label: "Experiences" },
    { id: "recommended", label: "Recommended" },
  ];

  const content = {
    about: `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.

I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...`,
    experiences: `I have been working in sales for over 5 years now, starting my career at a small startup before joining Salesforce. My journey has been incredible, working with amazing clients and helping them transform their businesses with our solutions.`,
    recommended: `I highly recommend checking out "The Sales Acceleration Formula" and joining our weekly product demos. Also, don't miss our upcoming webinar series on cloud solutions and digital transformation strategies.`,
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
