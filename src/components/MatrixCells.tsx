import React from "react";

interface MatrixCell {
  x: number;
  y: number;
  tone: "ink" | "inkStrong" | "white" | "whiteStrong" | "gold" | "goldStrong";
  delay: string;
  dur: string;
}

const CELL_STYLES: Record<
  MatrixCell["tone"],
  { fill: string; fillOpacity: number }
> = {
  ink: { fill: "#0A0A0C", fillOpacity: 0.055 },
  inkStrong: { fill: "#0A0A0C", fillOpacity: 0.12 },
  white: { fill: "#FFFFFF", fillOpacity: 0.05 },
  whiteStrong: { fill: "#FFFFFF", fillOpacity: 0.1 },
  gold: { fill: "#EAB308", fillOpacity: 0.16 },
  goldStrong: { fill: "#FACC15", fillOpacity: 0.28 },
};

// Crisp 14x14 index squares snapped to the 16x16 coordinate grid (x = 16*col + 2, y = 16*row + 2)
const HERO_CELLS: readonly MatrixCell[] = [
  // Upper-right perimeter scatter
  { x: 1378, y: 82, tone: "ink", delay: "0.4s", dur: "7.2s" },
  { x: 1410, y: 114, tone: "gold", delay: "1.8s", dur: "9.1s" },
  { x: 1346, y: 162, tone: "ink", delay: "2.3s", dur: "8.4s" },
  { x: 1394, y: 210, tone: "inkStrong", delay: "1.1s", dur: "10.3s" },
  { x: 1426, y: 242, tone: "ink", delay: "0.8s", dur: "6.9s" },
  { x: 1378, y: 290, tone: "gold", delay: "2.6s", dur: "8.8s" },
  { x: 1410, y: 338, tone: "ink", delay: "1.5s", dur: "9.6s" },
  { x: 1362, y: 386, tone: "ink", delay: "0.3s", dur: "11.2s" },
  { x: 1426, y: 402, tone: "inkStrong", delay: "2.1s", dur: "7.8s" },

  // Mid-right cluster behind/around card perimeter
  { x: 786, y: 434, tone: "ink", delay: "1.4s", dur: "9.4s" },
  { x: 1346, y: 450, tone: "ink", delay: "0.9s", dur: "8.1s" },
  { x: 1394, y: 450, tone: "goldStrong", delay: "2.4s", dur: "10.5s" },
  { x: 802, y: 482, tone: "inkStrong", delay: "1.7s", dur: "7.5s" },
  { x: 1298, y: 482, tone: "ink", delay: "0.5s", dur: "9.8s" },
  { x: 1362, y: 498, tone: "ink", delay: "2.8s", dur: "11.0s" },
  { x: 1410, y: 498, tone: "inkStrong", delay: "1.2s", dur: "8.6s" },

  // Lower band row y=530
  { x: 754, y: 530, tone: "ink", delay: "0.7s", dur: "9.2s" },
  { x: 850, y: 530, tone: "gold", delay: "1.9s", dur: "7.9s" },
  { x: 1010, y: 530, tone: "ink", delay: "2.5s", dur: "10.4s" },
  { x: 1138, y: 530, tone: "ink", delay: "0.2s", dur: "8.7s" },
  { x: 1218, y: 530, tone: "inkStrong", delay: "1.6s", dur: "11.5s" },
  { x: 1250, y: 530, tone: "gold", delay: "2.9s", dur: "9.0s" },
  { x: 1314, y: 530, tone: "ink", delay: "1.0s", dur: "7.4s" },
  { x: 1378, y: 530, tone: "ink", delay: "2.2s", dur: "10.8s" },
  { x: 1410, y: 530, tone: "goldStrong", delay: "0.6s", dur: "8.3s" },

  // Row y=562
  { x: 594, y: 562, tone: "ink", delay: "1.3s", dur: "10.1s" },
  { x: 706, y: 562, tone: "ink", delay: "2.7s", dur: "8.5s" },
  { x: 818, y: 562, tone: "inkStrong", delay: "0.8s", dur: "9.7s" },
  { x: 882, y: 562, tone: "ink", delay: "1.9s", dur: "7.6s" },
  { x: 962, y: 562, tone: "gold", delay: "0.4s", dur: "11.4s" },
  { x: 1042, y: 562, tone: "ink", delay: "2.0s", dur: "8.9s" },
  { x: 1106, y: 562, tone: "inkStrong", delay: "1.1s", dur: "9.5s" },
  { x: 1186, y: 562, tone: "goldStrong", delay: "2.6s", dur: "7.3s" },
  { x: 1234, y: 562, tone: "ink", delay: "0.9s", dur: "10.2s" },
  { x: 1266, y: 562, tone: "inkStrong", delay: "1.7s", dur: "8.2s" },
  { x: 1330, y: 562, tone: "ink", delay: "2.4s", dur: "9.9s" },
  { x: 1362, y: 562, tone: "gold", delay: "0.5s", dur: "7.7s" },
  { x: 1426, y: 562, tone: "ink", delay: "1.4s", dur: "11.1s" },

  // Row y=594
  { x: 418, y: 594, tone: "ink", delay: "2.1s", dur: "9.3s" },
  { x: 546, y: 594, tone: "gold", delay: "0.7s", dur: "8.4s" },
  { x: 642, y: 594, tone: "ink", delay: "1.8s", dur: "10.6s" },
  { x: 754, y: 594, tone: "inkStrong", delay: "0.3s", dur: "7.9s" },
  { x: 834, y: 594, tone: "ink", delay: "2.5s", dur: "9.1s" },
  { x: 914, y: 594, tone: "ink", delay: "1.2s", dur: "8.6s" },
  { x: 994, y: 594, tone: "inkStrong", delay: "2.8s", dur: "10.9s" },
  { x: 1058, y: 594, tone: "gold", delay: "0.6s", dur: "7.5s" },
  { x: 1122, y: 594, tone: "ink", delay: "1.5s", dur: "9.8s" },
  { x: 1154, y: 594, tone: "ink", delay: "2.3s", dur: "8.0s" },
  { x: 1218, y: 594, tone: "goldStrong", delay: "0.9s", dur: "11.3s" },
  { x: 1250, y: 594, tone: "ink", delay: "1.9s", dur: "7.2s" },
  { x: 1298, y: 594, tone: "inkStrong", delay: "0.4s", dur: "9.4s" },
  { x: 1346, y: 594, tone: "ink", delay: "2.2s", dur: "10.5s" },
  { x: 1394, y: 594, tone: "gold", delay: "1.0s", dur: "8.8s" },
  { x: 1410, y: 594, tone: "ink", delay: "2.7s", dur: "7.6s" },

  // Row y=626 (densest bottom seam across right 2/3)
  { x: 146, y: 626, tone: "ink", delay: "1.1s", dur: "9.7s" },
  { x: 306, y: 626, tone: "ink", delay: "2.4s", dur: "8.3s" },
  { x: 482, y: 626, tone: "inkStrong", delay: "0.5s", dur: "10.0s" },
  { x: 610, y: 626, tone: "gold", delay: "1.6s", dur: "7.8s" },
  { x: 690, y: 626, tone: "ink", delay: "2.9s", dur: "9.2s" },
  { x: 770, y: 626, tone: "ink", delay: "0.8s", dur: "11.0s" },
  { x: 818, y: 626, tone: "goldStrong", delay: "1.9s", dur: "8.1s" },
  { x: 866, y: 626, tone: "ink", delay: "0.2s", dur: "9.6s" },
  { x: 930, y: 626, tone: "inkStrong", delay: "2.1s", dur: "7.4s" },
  { x: 978, y: 626, tone: "ink", delay: "1.3s", dur: "10.7s" },
  { x: 1026, y: 626, tone: "ink", delay: "2.6s", dur: "8.5s" },
  { x: 1074, y: 626, tone: "gold", delay: "0.7s", dur: "9.9s" },
  { x: 1138, y: 626, tone: "inkStrong", delay: "1.4s", dur: "7.1s" },
  { x: 1186, y: 626, tone: "ink", delay: "2.2s", dur: "10.4s" },
  { x: 1218, y: 626, tone: "ink", delay: "0.9s", dur: "8.9s" },
  { x: 1266, y: 626, tone: "goldStrong", delay: "1.8s", dur: "9.5s" },
  { x: 1314, y: 626, tone: "ink", delay: "0.3s", dur: "7.9s" },
  { x: 1378, y: 626, tone: "inkStrong", delay: "2.5s", dur: "11.2s" },
  { x: 1410, y: 626, tone: "ink", delay: "1.2s", dur: "8.7s" },

  // Row y=658 (bottom edge)
  { x: 66, y: 658, tone: "ink", delay: "2.0s", dur: "9.0s" },
  { x: 242, y: 658, tone: "gold", delay: "0.6s", dur: "8.2s" },
  { x: 370, y: 658, tone: "ink", delay: "1.5s", dur: "10.3s" },
  { x: 530, y: 658, tone: "ink", delay: "2.8s", dur: "7.5s" },
  { x: 658, y: 658, tone: "inkStrong", delay: "1.0s", dur: "9.1s" },
  { x: 738, y: 658, tone: "ink", delay: "2.3s", dur: "8.4s" },
  { x: 802, y: 658, tone: "ink", delay: "0.4s", dur: "10.8s" },
  { x: 850, y: 658, tone: "gold", delay: "1.7s", dur: "7.7s" },
  { x: 898, y: 658, tone: "inkStrong", delay: "2.9s", dur: "9.4s" },
  { x: 946, y: 658, tone: "ink", delay: "0.9s", dur: "11.5s" },
  { x: 1010, y: 658, tone: "goldStrong", delay: "1.9s", dur: "8.0s" },
  { x: 1058, y: 658, tone: "ink", delay: "0.5s", dur: "9.8s" },
  { x: 1106, y: 658, tone: "ink", delay: "2.1s", dur: "7.3s" },
  { x: 1154, y: 658, tone: "inkStrong", delay: "1.3s", dur: "10.1s" },
  { x: 1202, y: 658, tone: "gold", delay: "2.6s", dur: "8.6s" },
  { x: 1234, y: 658, tone: "ink", delay: "0.8s", dur: "9.2s" },
  { x: 1282, y: 658, tone: "ink", delay: "1.6s", dur: "7.8s" },
  { x: 1330, y: 658, tone: "inkStrong", delay: "2.4s", dur: "10.6s" },
  { x: 1362, y: 658, tone: "gold", delay: "0.2s", dur: "8.9s" },
  { x: 1394, y: 658, tone: "ink", delay: "1.4s", dur: "9.7s" },
  { x: 1426, y: 658, tone: "inkStrong", delay: "2.7s", dur: "7.4s" },
];

// Bottom-aligned matrix cells for dark Footer
const FOOTER_CELLS: readonly MatrixCell[] = [
  { x: 1346, y: 50, tone: "white", delay: "0.5s", dur: "8.8s" },
  { x: 1410, y: 82, tone: "gold", delay: "1.7s", dur: "9.6s" },
  { x: 1378, y: 146, tone: "whiteStrong", delay: "2.4s", dur: "7.9s" },
  { x: 1426, y: 210, tone: "white", delay: "1.0s", dur: "10.4s" },
  { x: 1330, y: 274, tone: "gold", delay: "2.1s", dur: "8.3s" },
  { x: 1394, y: 306, tone: "white", delay: "0.7s", dur: "9.5s" },
  { x: 1186, y: 338, tone: "white", delay: "1.4s", dur: "10.7s" },
  { x: 1282, y: 338, tone: "goldStrong", delay: "2.6s", dur: "8.1s" },
  { x: 1362, y: 338, tone: "whiteStrong", delay: "0.9s", dur: "9.2s" },
  { x: 1410, y: 338, tone: "white", delay: "1.8s", dur: "7.5s" },
  { x: 962, y: 370, tone: "white", delay: "0.4s", dur: "9.9s" },
  { x: 1090, y: 370, tone: "gold", delay: "2.2s", dur: "8.4s" },
  { x: 1234, y: 370, tone: "whiteStrong", delay: "1.1s", dur: "10.1s" },
  { x: 1314, y: 370, tone: "white", delay: "2.8s", dur: "7.8s" },
  { x: 1394, y: 370, tone: "gold", delay: "0.6s", dur: "9.3s" },
  { x: 674, y: 402, tone: "white", delay: "1.9s", dur: "8.6s" },
  { x: 834, y: 402, tone: "white", delay: "0.8s", dur: "10.6s" },
  { x: 1010, y: 402, tone: "whiteStrong", delay: "2.5s", dur: "7.6s" },
  { x: 1138, y: 402, tone: "goldStrong", delay: "1.3s", dur: "9.4s" },
  { x: 1250, y: 402, tone: "white", delay: "2.0s", dur: "8.2s" },
  { x: 1346, y: 402, tone: "gold", delay: "0.3s", dur: "11.1s" },
  { x: 1426, y: 402, tone: "whiteStrong", delay: "1.6s", dur: "8.9s" },
  { x: 386, y: 434, tone: "white", delay: "2.3s", dur: "9.7s" },
  { x: 578, y: 434, tone: "gold", delay: "0.5s", dur: "7.4s" },
  { x: 754, y: 434, tone: "whiteStrong", delay: "1.5s", dur: "10.2s" },
  { x: 914, y: 434, tone: "white", delay: "2.7s", dur: "8.5s" },
  { x: 1058, y: 434, tone: "gold", delay: "1.0s", dur: "9.1s" },
  { x: 1186, y: 434, tone: "white", delay: "2.1s", dur: "7.9s" },
  { x: 1298, y: 434, tone: "whiteStrong", delay: "0.7s", dur: "10.8s" },
  { x: 1378, y: 434, tone: "goldStrong", delay: "1.8s", dur: "8.7s" },
  { x: 1410, y: 434, tone: "white", delay: "2.4s", dur: "9.3s" },
];

/** Absolute zero-height dot-matrix 14x14 cell overlay clipped to its parent section. */
export function MatrixCells({ variant }: { variant: "hero" | "footer" }) {
  const height = variant === "hero" ? 672 : 448;
  const cells = variant === "hero" ? HERO_CELLS : FOOTER_CELLS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <svg
        width="1440"
        height={height}
        viewBox={`0 0 1440 ${height}`}
        fill="none"
        className="absolute bottom-0 left-1/2 block w-[1440px] -translate-x-1/2"
      >
        {cells.map((cell) => {
          const style = CELL_STYLES[cell.tone];
          return (
            <rect
              key={`${cell.x}-${cell.y}`}
              x={cell.x}
              y={cell.y}
              width="14"
              height="14"
              fill={style.fill}
              fillOpacity={style.fillOpacity}
              className="hero-cell"
              style={
                {
                  "--cell-delay": cell.delay,
                  "--cell-dur": cell.dur,
                  "--cell-min": 0.42,
                } as React.CSSProperties
              }
            />
          );
        })}
      </svg>
    </div>
  );
}
