"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type ImageModalProps = {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  altText: string;
};

export function ImageModal({ isOpen, onClose, imageSrc, altText }: ImageModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl w-full max-h-[90vh] bg-[#050408] border border-[var(--electric-blue)] rounded-sm p-1 shadow-[0_0_50px_rgba(123,54,255,0.2)] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-8 h-8 bg-[var(--electric-blue)] text-white flex items-center justify-center rounded-sm hover:bg-white hover:text-black transition-colors z-10"
        >
          <span className="material-symbols-outlined text-sm">close</span>
        </button>
        <div className="overflow-auto max-h-[calc(90vh-2rem)]">
            <img 
            src={imageSrc} 
            alt={altText} 
            className="w-full h-auto block"
            />
        </div>
      </div>
    </div>,
    document.body
  );
}
