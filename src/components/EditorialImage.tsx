import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  polaroid?: boolean;
}

const BASE_URL = import.meta.env.BASE_URL;

export const ASSETS = {
  heroLab: `${BASE_URL}src/assets/images/hero_robotics_lab_1796055380166.jpg`,
  anushkaPottery: `${BASE_URL}assets/aistudio/image_0eb8ae94.jpeg`,
  workbench: `${BASE_URL}src/assets/images/experiment_workbench_1796055381357.jpg`,
  londonVenue: `${BASE_URL}src/assets/images/london_event_venue_1796055381010.jpg`,
  manufacturing: `${BASE_URL}src/assets/images/manufacturing_precision_1796055382293.jpg`,
  fieldNotes: `${BASE_URL}src/assets/images/editorial_field_notes_1796055383103.jpg`,
} as const;

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  figureNumber,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = 'object-cover',
  priority = false,
  polaroid = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (polaroid) {
    return (
      <figure className={`group relative ${className}`}>
        {/* Masking tape corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 border border-[#171717]/30 bg-[#E8DFCE]/90"
        />
        <div className="border-2 border-[#171717] bg-[#FFFFFF] p-3 pb-5 polaroid-shadow">
          <div className={`relative overflow-hidden border border-[#171717] bg-[#E8DFCE] ${aspectClass}`}>
            {!failed ? (
              <img
                src={src}
                alt={alt}
                loading={priority ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className={`h-full w-full ${imgClassName}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-center font-mono-tech text-xs text-[#171717]">
                {alt}
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 bg-[#171717] px-2 py-0.5 font-mono-tech text-[10px] tracking-wider text-[#F2EBDD]"
            >
              {figureNumber}
            </div>
          </div>
          <figcaption className="mt-4 px-1 font-sans text-sm italic leading-snug text-[#171717]">
            {caption}
          </figcaption>
        </div>
      </figure>
    );
  }

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative overflow-hidden border border-[#171717] bg-[#E8DFCE] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-start justify-between bg-[#E8DFCE] p-6 text-[#171717]">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#D94B2B]">
              {figureNumber}
            </span>
            <div className="max-w-xs">
              <p className="font-display text-2xl font-bold uppercase leading-tight">
                {caption}
              </p>
              <p className="mt-2 font-mono-tech text-xs text-[#89867E]">{alt}</p>
            </div>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 bg-[#171717] px-2 py-0.5 font-mono-tech text-[11px] tracking-wider text-[#F2EBDD]"
        >
          {figureNumber}
        </div>
      </div>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 border-b border-[#171717]/20 pb-2 text-xs">
        <span className="font-sans text-[#171717]/80">{caption}</span>
        <span className="font-mono-tech shrink-0 text-[11px] text-[#89867E]">
          {figureNumber}
        </span>
      </figcaption>
    </figure>
  );
};
