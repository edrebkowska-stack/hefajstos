import { useState } from 'react';

interface HefajstosLogoProps {
  className?: string;
}

export function HefajstosLogo({ className = 'h-9 w-auto' }: HefajstosLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className={`inline-flex items-center font-display font-bold tracking-tight text-[#F2F2F2] whitespace-nowrap shrink-0 ${className}`}>
        <span className="text-[#E3000F] mr-1.5">H</span>
        <span>hefajstos</span>
      </span>
    );
  }

  return (
    <img
      src="/hefajstos-logo.svg"
      alt="Hefajstos — bramy, ogrodzenia, kowalstwo"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`block select-none shrink-0 ${className}`}
    />
  );
}
