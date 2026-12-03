import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = "" }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 text-slate-400 p-6 ${className}`}
      >
        <ImageIcon className="w-8 h-8 mb-2 text-slate-400" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-500 text-center max-w-[220px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
