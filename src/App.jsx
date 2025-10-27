import TabWidget from "./components/TabWidget";
import GalleryWidget from "./components/GalleryWidget";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E1E1E] via-[#2D2D2D] to-[#1A1A1A] flex items-center justify-center p-8">
      <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left side - Empty for laptop screens */}
        <div className="hidden lg:block"></div>

        {/* Right side - Widgets */}
        <div className="space-y-6 w-full max-w-[720px] mx-auto lg:mx-0">
          <TabWidget />
          <GalleryWidget />
        </div>
      </div>
    </div>
  );
}

export default App;
