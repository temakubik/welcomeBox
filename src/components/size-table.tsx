"use client";

import { useState } from "react";
import { ImageModal } from "./image-modal";

type SizeRow = {
  size: string;
  width: string;
  length: string;
};

type SizeTableProps = {
  title: string;
  rows: SizeRow[];
  imageSrc?: string;
};

export function SizeTable({ title, rows, imageSrc }: SizeTableProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative group/table">
      <div className="flex items-center justify-between border-b border-[#2D2833] pb-2 mb-4">
        <p className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">
          {title}
        </p>
        {imageSrc && (
          <div className="relative group/tooltip z-10">
            <div
              onClick={() => setIsModalOpen(true)}
              className="cursor-pointer flex items-center justify-center w-6 h-6 rounded-full border border-[#2D2833] bg-[#0F0E14] hover:border-[var(--electric-blue)] hover:bg-[var(--electric-blue)] transition-all duration-300"
            >
              <span className="material-symbols-outlined text-[14px] text-[var(--text-secondary)] group-hover:text-white transition-colors">
                info
              </span>
            </div>
            
            <div 
              onClick={() => setIsModalOpen(true)}
              className="absolute bottom-full right-0 mb-3 px-3 py-2 bg-[var(--electric-blue)] text-white text-[10px] font-mono font-bold uppercase tracking-wider rounded-sm opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/tooltip:translate-y-0 cursor-pointer shadow-[0_4px_15px_rgba(123,54,255,0.4)] pointer-events-none group-hover/tooltip:pointer-events-auto min-w-max"
            >
              Открыть схему
              <div className="absolute top-full right-2 -mt-[1px] border-4 border-transparent border-t-[var(--electric-blue)]"></div>
            </div>
          </div>
        )}
      </div>
      
      {imageSrc && (
        <ImageModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          imageSrc={imageSrc}
          altText={`Size chart for ${title}`}
        />
      )}

      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left pb-3 text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
              Размер
            </th>
            <th className="text-center pb-3 text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
              Ширина
            </th>
            <th className="text-center pb-3 text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
              Длина
            </th>
          </tr>
        </thead>
        <tbody className="text-[var(--text-secondary)]">
          {rows.map((row) => (
            <tr
              className="border-b border-[#1A1820] hover:bg-[#0F0E14] transition-colors"
              key={row.size}
            >
              <td className="py-3 text-sm font-medium">{row.size}</td>
              <td className="text-center py-3 text-sm">{row.width}</td>
              <td className="text-center py-3 text-sm">{row.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
