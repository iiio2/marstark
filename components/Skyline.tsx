type Gable = "point" | "step" | "neck" | "flat";
type House = { x: number; w: number; h: number; gable: Gable; beacon?: boolean };

const BASE = 160;

/** A row of townhouses, left to right. Heights are the eave line; gables add to it. */
const houses: House[] = [
  { x: 0, w: 70, h: 72, gable: "flat" },
  { x: 70, w: 64, h: 84, gable: "step" },
  { x: 134, w: 56, h: 78, gable: "point" },
  { x: 190, w: 62, h: 90, gable: "neck" },
  { x: 252, w: 96, h: 64, gable: "flat" },
  { x: 348, w: 60, h: 82, gable: "point" },
  { x: 408, w: 66, h: 94, gable: "step" },
  { x: 474, w: 58, h: 76, gable: "neck" },
  { x: 532, w: 120, h: 58, gable: "flat" },
  { x: 652, w: 64, h: 88, gable: "point", beacon: true },
  { x: 716, w: 58, h: 74, gable: "neck" },
  { x: 774, w: 66, h: 86, gable: "step" },
  { x: 840, w: 90, h: 62, gable: "flat" },
  { x: 930, w: 60, h: 80, gable: "point" },
  { x: 990, w: 64, h: 92, gable: "neck" },
  { x: 1054, w: 62, h: 76, gable: "step" },
  { x: 1116, w: 56, h: 84, gable: "point" },
  { x: 1172, w: 108, h: 66, gable: "flat" },
];

function outline({ x, w, h, gable }: House): string {
  const top = BASE - h;
  const r = x + w;
  switch (gable) {
    case "point":
      return `M${x} ${BASE}V${top}L${x + w / 2} ${top - w * 0.42}L${r} ${top}V${BASE}Z`;
    case "step": {
      const s = w / 6;
      const rise = 9;
      return `M${x} ${BASE}V${top}H${x + s}V${top - rise}H${x + 2 * s}V${top - 2 * rise}H${x + 4 * s}V${top - rise}H${x + 5 * s}V${top}H${r}V${BASE}Z`;
    }
    case "neck":
      return `M${x} ${BASE}V${top}Q${x + w * 0.28} ${top} ${x + w * 0.3} ${top - 14}V${top - 30}H${x + w * 0.7}V${top - 14}Q${x + w * 0.72} ${top} ${r} ${top}V${BASE}Z`;
    case "flat":
      return `M${x} ${BASE}V${top}H${r}V${BASE}Z`;
  }
}

function windows({ x, w, h }: House): string {
  const rects: string[] = [];
  const cols = w > 80 ? 3 : 2;
  const gap = w / (cols + 1);
  for (let y = BASE - h + 14; y < BASE - 30; y += 26) {
    for (let c = 1; c <= cols; c++) rects.push(`M${x + c * gap - 5} ${y}h10v15h-10z`);
  }
  return rects.join("");
}

function apex(house: House): number {
  return BASE - house.h - house.w * 0.42;
}

type Props = { className?: string };

/** Decorative street of gabled houses (original artwork). One carries the beacon. */
export default function Skyline({ className = "" }: Props) {
  const beaconHouse = houses.find((h) => h.beacon);
  return (
    <svg
      viewBox={`0 0 1280 ${BASE}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={`block w-full ${className}`}
    >
      <path d={houses.map(outline).join("")} className="fill-petrol" />
      <path d={houses.map(windows).join("")} className="fill-sand" opacity={0.16} />
      {beaconHouse && (
        <circle cx={beaconHouse.x + beaconHouse.w / 2} cy={apex(beaconHouse) - 12} r={7} className="fill-beacon" />
      )}
    </svg>
  );
}
