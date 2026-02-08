"use client";

import { useEffect, useState } from "react";

type HeroImageProps = {
  images: string[];
};

export function HeroImage({ images }: HeroImageProps) {
  const [currentImage, setCurrentImage] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Pick a random image on mount
    const randomIndex = Math.floor(Math.random() * images.length);
    setCurrentImage(images[randomIndex]);
    setIsLoaded(true);
  }, [images]);

  return (
    <div className="aspect-[16/10] bg-[#0F0E14] border border-[#2D2833] overflow-hidden relative group rounded-sm shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-t from-[#050408]/90 to-transparent z-10"></div>
      {/* Decorative tech overlays */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--electric-blue)]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20"></div>
      <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-[var(--electric-blue)]/30 opacity-50 z-20"></div>
      
      {/* Loading state or Image */}
      {currentImage && (
        <img
          alt="Branded Welcome Box"
          className={`w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100 ${isLoaded ? 'scale-100' : 'scale-105 blur-sm'}`}
          src={`/hero/${currentImage}`}
        />
      )}
      
      {/* UI Overlay Elements */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-[var(--electric-blue)] animate-pulse rounded-full"></span>
        <span className="text-[10px] font-mono text-[var(--electric-blue)] uppercase tracking-widest">
          Live_Feed
        </span>
      </div>
    </div>
  );
}
