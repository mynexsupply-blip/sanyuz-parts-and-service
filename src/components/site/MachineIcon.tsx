import type { ReactNode, SVGProps } from "react";

import type { MachineKind } from "@/lib/site-data";

// Duotone fill used for machine bodies; outlines use the stroke.
const F = { fill: "currentColor", fillOpacity: 0.16 } as const;

const wheel = (cx: number, cy: number, r: number) => (
  <g key={`${cx}-${cy}`}>
    <circle cx={cx} cy={cy} r={r} {...F} />
    <circle cx={cx} cy={cy} r={r * 0.35} />
  </g>
);

const track = (x: number, y: number, w: number) => (
  <g>
    <rect x={x} y={y} width={w} height={10} rx={5} {...F} />
    {[x + 5, x + w / 2, x + w - 5].map((cx) => (
      <circle key={cx} cx={cx} cy={y + 5} r={1.8} />
    ))}
  </g>
);

const ICONS: Record<MachineKind, ReactNode> = {
  excavators: (
    <>
      {track(4, 44, 32)}
      <path d="M6 44v-8a2 2 0 0 1 2-2h26v10" {...F} />
      <path d="M21 34V21h8l5 8v5" {...F} />
      <path d="M24 24h4l3 5h-7z" />
      <path d="M33 33 44 12l5 2-10 20" {...F} />
      <path d="M49 14l8 18" strokeWidth={3} />
      <path d="M30 29l10-13" />
      <path d="M53 31h8l-1.5 8.5c-5 2.5-9.5.5-10.5-4z" {...F} />
    </>
  ),
  "dump-trucks": (
    <>
      <path d="M4 21h38l4-4h5v6l-6 17H9z" {...F} />
      <path d="M12 27h28M13 33h26" />
      <path d="M47 40V28h8l5 6v6" {...F} />
      <path d="M49 30h5l3 4h-8z" />
      <path d="M5 41h55" />
      {wheel(16, 48, 7)}
      {wheel(48, 48, 7)}
    </>
  ),
  loaders: (
    <>
      <path d="M4 42V30h14V14h15l3 12v16z" {...F} />
      <path d="M21 17h10l2 9H21z" />
      <path d="M36 32h9" />
      <path d="M36 28l16 9" strokeWidth={3} />
      <path d="M50 28h5a6 6 0 0 1 6 6v11l-12-2z" {...F} />
      {wheel(14, 47, 8)}
      {wheel(42, 47, 8)}
    </>
  ),
  cranes: (
    <>
      <rect x={4} y={38} width={56} height={6} rx={1} {...F} />
      <path d="M47 38V27h8l5 6v5" {...F} />
      <path d="M49 29h5l3 4h-8z" />
      <path d="M13 38v-6h11v6" {...F} />
      <path d="M12 35 38 6l4 3-24 28" {...F} />
      <path d="M40 8v15" />
      <path d="M40 23a2.5 2.5 0 1 0 2.5 2.5" />
      {wheel(12, 50, 5)}
      {wheel(24, 50, 5)}
      {wheel(43, 50, 5)}
      {wheel(55, 50, 5)}
    </>
  ),
  tractors: (
    <>
      <path d="M4 42V18a4 4 0 0 1 4-4h14l5 10v18z" {...F} />
      <path d="M8 18h12l3.5 7H8z" />
      <path d="M30 12v26" strokeWidth={2.6} />
      <path d="M4 42h56" />
      <path d="M36 38h22v4H36z" {...F} />
      {wheel(14, 48, 6)}
      {wheel(41, 48, 6)}
      {wheel(53, 48, 6)}
    </>
  ),
  graders: (
    <>
      <path d="M4 42V32h22v10z" {...F} />
      <path d="M13 32V16h12l2 16" {...F} />
      <path d="M16 19h7l1 8h-8z" />
      <path d="M26 35c12-9 24-9 30 1v6" strokeWidth={3} />
      <path d="M38 29v14" />
      <path d="M30 49c5-4 11-4 16 0" strokeWidth={3} />
      {wheel(10, 48, 6)}
      {wheel(23, 48, 6)}
      {wheel(56, 48, 6)}
    </>
  ),
  rollers: (
    <>
      <path d="M4 40V28h28v12z" {...F} />
      <path d="M10 28V13h16l2 15" {...F} />
      <path d="M7 12h22" />
      <path d="M13 16h10l1 8H13z" />
      <path d="M32 32h8l5 4" />
      <circle cx={46} cy={44} r={11} {...F} />
      <circle cx={46} cy={44} r={3} />
      {wheel(15, 46, 8)}
    </>
  ),
  pavers: (
    <>
      {track(10, 44, 38)}
      <path d="M8 44V30h40v14" {...F} />
      <path d="M48 31l12-7v14H48" {...F} />
      <path d="M18 30V17h20v13" />
      <path d="M14 16h28" strokeWidth={2.6} />
      <path d="M2 40h7v7H2z" {...F} />
    </>
  ),
  "concrete-pumps": (
    <>
      <rect x={4} y={38} width={56} height={6} rx={1} {...F} />
      <path d="M47 38V27h8l5 6v5" {...F} />
      <path d="M49 29h5l3 4h-8z" />
      <path d="M12 38v-6h11v6" {...F} />
      <path d="M17 32 22 19 40 9l15 4 4 12" strokeWidth={3} />
      <circle cx={22} cy={19} r={1.6} />
      <circle cx={40} cy={9} r={1.6} />
      <circle cx={55} cy={13} r={1.6} />
      <path d="M59 25v7" />
      {wheel(12, 50, 5)}
      {wheel(24, 50, 5)}
      {wheel(43, 50, 5)}
      {wheel(55, 50, 5)}
    </>
  ),
  "piling-rigs": (
    <>
      {track(4, 46, 34)}
      <path d="M6 46V36h26v10" {...F} />
      <path d="M21 36v-8h8l3 8" {...F} />
      <rect x={40} y={3} width={6} height={44} rx={1} {...F} />
      <path d="M40 10h6M40 18h6M40 26h6" />
      <path d="M32 40l8-14" />
      <rect x={37} y={30} width={12} height={6} rx={1} {...F} />
      <path d="M43 47v6l-2 2 4 2-2 2" />
    </>
  ),
  plants: (
    <>
      <path d="M2 56h60" />
      <path d="M6 40V12l4-5 4 5v28z" {...F} />
      <path d="M18 40V12l4-5 4 5v28z" {...F} />
      <path d="M6 40l-2 16M14 40l2 16M18 40l-2 16M26 40l2 16" />
      <rect x={32} y={14} width={14} height={42} {...F} />
      <path d="M30 14h18M35 22h8M35 30h8" />
      <path d="M62 52 46 26" strokeWidth={3} />
      <path d="M57 44l-2-3M53 38l-2-3" />
    </>
  ),
  "tower-cranes": (
    <>
      <path d="M14 57h18" strokeWidth={2.6} />
      <path d="M20 57V14M26 57V14" />
      <path d="M20 57l6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-7" />
      <path d="M4 14h58" strokeWidth={2.6} />
      <path d="M23 3v11M23 3 62 14M23 3 6 14" />
      <rect x={5} y={14} width={9} height={6} {...F} />
      <rect x={26} y={14} width={6} height={6} {...F} />
      <path d="M50 14v18" />
      <path d="M50 32a2.5 2.5 0 1 1-2.5 2.5" />
      <rect x={44} y={38} width={12} height={7} rx={1} {...F} />
    </>
  ),
  "crawler-cranes": (
    <>
      {track(4, 46, 30)}
      <path d="M4 46V36h24v10" {...F} />
      <path d="M19 36v-8h8l2 8" {...F} />
      <path d="M26 38 54 4M31 40 58 7" />
      <path d="M26 38l9 -3 -1 -7 9 -3 0 -7 8 -3 0 -8" />
      <path d="M12 35l4-12 39-18" />
      <path d="M57 6v24" />
      <path d="M57 30a2.5 2.5 0 1 1-2.5 2.5" />
    </>
  ),
  "reach-stackers": (
    <>
      <path d="M4 42V32h48v10z" {...F} />
      <path d="M24 32V20h11l2 12" {...F} />
      <path d="M27 23h6l1 6h-7z" />
      <path d="M6 33 46 12l4 4L10 36" {...F} />
      <rect x={42} y={17} width={20} height={14} rx={1} {...F} />
      <path d="M47 17v14M52 17v14M57 17v14" />
      {wheel(14, 48, 7)}
      {wheel(42, 48, 7)}
    </>
  ),
  "backhoe-loaders": (
    <>
      <path d="M14 42V30h38v12z" {...F} />
      <path d="M18 30V14h15l3 16" {...F} />
      <path d="M21 17h10l2 9H21z" />
      <path d="M14 33 10 14 3 30" strokeWidth={3} />
      <path d="M3 30c-2 5 2 8 6 6l1-4z" {...F} />
      <path d="M50 35l7 4" strokeWidth={3} />
      <path d="M55 33h7v10h-9z" {...F} />
      {wheel(24, 46, 8)}
      {wheel(46, 48, 6)}
    </>
  ),
  roadheaders: (
    <>
      {track(6, 44, 34)}
      <path d="M4 44V32h38v12" {...F} />
      <path d="M12 32l-9-10" strokeWidth={3} />
      <path d="M15 32v-8h10v8" {...F} />
      <path d="M40 37l11-12" strokeWidth={3.4} />
      <circle cx={54} cy={22} r={6} {...F} />
      <path d="M54 13v3M54 28v3M45 22h3M60 22h3M48 16l2 2M58 26l2 2M60 16l-2 2M48 28l2-2" />
    </>
  ),
  hammers: (
    <>
      <path d="M22 9h20" strokeWidth={2.6} />
      <path d="M28 9V4h8v5" />
      <rect x={24} y={9} width={16} height={31} rx={2} {...F} />
      <path d="M24 18h16M24 30h16" />
      <path d="M29 40h6v11l-3 6-3-6z" {...F} />
      <path d="M20 54l-5 2M44 54l5 2M22 59l-3 3M42 59l3 3" />
    </>
  ),
};

export function MachineIcon({
  kind,
  title,
  ...props
}: { kind: MachineKind; title?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title && <title>{title}</title>}
      {ICONS[kind]}
    </svg>
  );
}
