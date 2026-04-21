import Image from "next/image";

export default function Gallery() {
  const images = [
    "/gallery/1.jpg",
    "/gallery/2.jpg",
    "/gallery/3.jpg",
    "/gallery/4.jpg",
    "/gallery/5.jpg",
    "/gallery/6.jpg",
    "/gallery/7.jpg",
    "/gallery/8.jpg",
  ];

  return (
    <section className="py-24 border-t border-[#1A1820] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--electric-blue)]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--electric-blue)]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-sm bg-[var(--electric-blue)] animate-pulse" />
              <span className="text-[var(--electric-blue)] font-mono text-xs uppercase tracking-widest">
                System_Visuals
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
              Visual <span className="text-[var(--text-secondary)]">Records</span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-lg">
              Archived visual data from the Welcome Box integration process.
            </p>
          </div>
          
          <div className="font-mono text-xs text-[var(--text-tertiary)] uppercase border border-[#2D2833] py-2 px-4 rounded-sm bg-[#0A090E]">
            Directory: /public/gallery
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 pb-4 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {images.map((src, index) => (
            <div 
              key={index} 
              className="min-w-[80%] sm:min-w-0 snap-center group relative aspect-square overflow-hidden rounded-sm border border-[#2D2833] bg-[#0A090E]"
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[var(--electric-blue)] opacity-0 group-hover:opacity-100 transition-opacity z-20" />
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[var(--electric-blue)] opacity-0 group-hover:opacity-100 transition-opacity z-20" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[var(--electric-blue)] opacity-0 group-hover:opacity-100 transition-opacity z-20" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[var(--electric-blue)] opacity-0 group-hover:opacity-100 transition-opacity z-20" />

              {/* Image */}
              <div className="relative w-full h-full transform transition-transform duration-500 group-hover:scale-105">
                <Image
                  src={src}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  unoptimized
                />
              </div>

              {/* Overlay info */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-4">
                <span className="font-mono text-[10px] text-[var(--electric-blue)] uppercase tracking-wider">
                  IMG_00{index + 1}.RAW
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
