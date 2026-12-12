import { useMemo } from 'react';

interface SnowfallOverlayProps {
  enabled: boolean;
}

export function SnowfallOverlay({ enabled }: SnowfallOverlayProps) {
  const flakes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 4.3 + (idx % 3) * 2.1) % 98}%`,
        size: idx % 3 === 0 ? 5 : idx % 2 === 0 ? 3.5 : 2.5,
        duration: `${10 + (idx % 7) * 2.2}s`,
        delay: `${-(idx * 1.1)}s`,
        opacity: idx % 4 === 0 ? 0.55 : 0.3,
      })),
    []
  );

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden no-print"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake-particle absolute top-0 rounded-full bg-white"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}
