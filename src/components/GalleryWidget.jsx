import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GalleryWidget = () => {
  const [images, setImages] = useState([
    "https://i.pinimg.com/236x/c0/38/16/c0381644893c736fec626e8240c1b7cf.jpg",
    "https://wallpapercat.com/w/full/5/a/0/306069-3840x2160-desktop-4k-interstellar-wallpaper.jpg",
    "https://images3.alphacoders.com/551/551456.jpg",
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef(null);

  const triggerUpload = () => fileInputRef.current.click();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setImages((prev) => {
        const updated = [...prev, imageURL];
        setCurrentIndex(updated.length - 1); // Go to newest image page
        return updated;
      });
    }
  };

  const pageIndex = Math.floor(currentIndex / 3);
  const currentImages = images.slice(pageIndex * 3, pageIndex * 3 + 3);

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  const pageVariants = {
    enter: { opacity: 0, x: 30, transition: { duration: 0.35 } },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30, transition: { duration: 0.35 } },
  };

  return (
    <div className="bg-[#363C43] rounded-[18px] p-6 shadow-[5px_5px_15px_rgba(0,0,0,0.5)]">
      {/* Help Icon */}
      <div className="flex justify-start mb-4">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="w-6 h-6 bg-[#171717] rounded-full flex items-center justify-center text-[#A3ADB2] text-xs font-semibold cursor-pointer"
        >
          ?
        </motion.div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="bg-[#171717] px-8 py-3.5 rounded-[18px]">
          <span className="text-white font-medium text-sm">Gallery</span>
        </div>

        <div className="flex gap-3 items-center">
          {/* Upload */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={triggerUpload}
            className="px-6 py-2.5 bg-[#FFFFFF08] text-white rounded-[20px] text-xs font-bold"
          >
            + ADD IMAGE
          </motion.button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleUpload}
            accept="image/*"
            className="hidden"
          />

          {/* Arrows */}
          {[prevImage, nextImage].map((fn, i) => (
            <motion.button
              key={i}
              onClick={fn}
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.1 }}
              className="w-11 h-11 bg-gradient-to-br from-[#303439] to-[#161718] rounded-full flex items-center justify-center text-[#6F787C]"
            >
              <svg width="16" height="16" fill="none">
                <path
                  d={i === 0 ? "M10 12L6 8L10 4" : "M6 12L10 8L6 4"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Animated Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pageIndex}
          variants={pageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="grid grid-cols-3 gap-4 mb-4"
        >
          {currentImages.map((img, i) => (
            <motion.div
              key={i}
              layout
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 250, damping: 18 }}
              onClick={() => setCurrentIndex(pageIndex * 3 + i)}
              className="aspect-square bg-[#1E1E1E] rounded-[24px] overflow-hidden cursor-pointer"
            >
              <motion.img
                src={img}
                alt="Gallery Item"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Pagination */}
      <div className="flex justify-center gap-1.5">
        {Array.from({ length: Math.ceil(images.length / 3) }, (_, i) => (
          <motion.div
            key={i}
            animate={{ scale: i === pageIndex ? 1.2 : 1 }}
            className={`w-2 h-2 rounded-full ${
              i === pageIndex ? "bg-[#4A4E54]" : "bg-[#2E3238]"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default GalleryWidget;
