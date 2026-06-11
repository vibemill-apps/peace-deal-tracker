"use client";
import { RegionData } from "@/lib/data";

interface MapPanelProps {
  regions: RegionData[];
  selectedId: string | null;
  onSelectRegion: (id: string) => void;
  hoveredId: string | null;
  onHoverRegion: (id: string | null) => void;
}

// Intensity-to-color mapping — higher intensity = more severe
function intensityColor(intensity: number, hover: boolean, selected: boolean): string {
  const baseOpacity = hover ? 0.9 : selected ? 0.85 : 0.7;
  // red scale: low=greenish, mid=orange, high=dark red
  if (intensity > 75) return `rgba(180, 30, 30, ${baseOpacity})`;
  if (intensity > 55) return `rgba(210, 100, 30, ${baseOpacity})`;
  if (intensity > 35) return `rgba(220, 170, 50, ${baseOpacity})`;
  return `rgba(100, 180, 100, ${baseOpacity})`;
}

export default function MapPanel({
  regions,
  selectedId,
  onSelectRegion,
  hoveredId,
  onHoverRegion,
}: MapPanelProps) {
  // Abstract map layout: a stylized set of regions approximating Iran's shape
  return (
    <div className="relative w-full h-full min-h-[300px]">
      <svg
        viewBox="0 0 800 700"
        className="w-full h-full"
        role="img"
        aria-label="Conflict intensity map of Iran region"
      >
        <defs>
          <filter id="shadow">
            <feDropShadow dx="1" dy="1" stdDeviation="2" floodOpacity="0.3" />
          </filter>
        </defs>
        {/* Background */}
        <rect width="800" height="700" fill="#1a2530" />

        {/* Region: Tehran (north-center) */}
        {(() => {
          const r = regions.find((r) => r.id === "tehran")!;
          return (
            <polygon
              key="tehran"
              points="380,140 460,130 490,190 450,250 370,240 340,190"
              fill={intensityColor(
                r.intensity,
                hoveredId === "tehran",
                selectedId === "tehran"
              )}
              stroke={selectedId === "tehran" ? "#ffffff" : "#2a3a4a"}
              strokeWidth={selectedId === "tehran" ? 3 : 1.5}
              filter="url(#shadow)"
              className="cursor-pointer transition-all duration-150"
              onClick={() => onSelectRegion("tehran")}
              onMouseEnter={() => onHoverRegion("tehran")}
              onMouseLeave={() => onHoverRegion(null)}
              role="button"
              aria-label={`Tehran Province, intensity ${r.intensity}`}
            />
          );
        })()}

        {/* Region: Strait of Hormuz (south, small strategic) */}
        {(() => {
          const r = regions.find((r) => r.id === "hormuz")!;
          return (
            <ellipse
              key="hormuz"
              cx="470"
              cy="480"
              rx="35"
              ry="20"
              fill={intensityColor(
                r.intensity,
                hoveredId === "hormuz",
                selectedId === "hormuz"
              )}
              stroke={selectedId === "hormuz" ? "#ffffff" : "#2a3a4a"}
              strokeWidth={selectedId === "hormuz" ? 3 : 1.5}
              filter="url(#shadow)"
              className="cursor-pointer transition-all duration-150"
              onClick={() => onSelectRegion("hormuz")}
              onMouseEnter={() => onHoverRegion("hormuz")}
              onMouseLeave={() => onHoverRegion(null)}
              role="button"
              aria-label={`Strait of Hormuz, intensity ${r.intensity}`}
            />
          );
        })()}

        {/* Region: Isfahan (central) */}
        {(() => {
          const r = regions.find((r) => r.id === "isfahan")!;
          return (
            <polygon
              key="isfahan"
              points="330,290 430,280 450,350 400,400 310,380 290,320"
              fill={intensityColor(
                r.intensity,
                hoveredId === "isfahan",
                selectedId === "isfahan"
              )}
              stroke={selectedId === "isfahan" ? "#ffffff" : "#2a3a4a"}
              strokeWidth={selectedId === "isfahan" ? 3 : 1.5}
              filter="url(#shadow)"
              className="cursor-pointer transition-all duration-150"
              onClick={() => onSelectRegion("isfahan")}
              onMouseEnter={() => onHoverRegion("isfahan")}
              onMouseLeave={() => onHoverRegion(null)}
              role="button"
              aria-label={`Isfahan Region, intensity ${r.intensity}`}
            />
          );
        })()}

        {/* Region: Fars (south-central) */}
        {(() => {
          const r = regions.find((r) => r.id === "fars")!;
          return (
            <polygon
              key="fars"
              points="310,420 420,410 460,480 370,510 270,480 280,430"
              fill={intensityColor(
                r.intensity,
                hoveredId === "fars",
                selectedId === "fars"
              )}
              stroke={selectedId === "fars" ? "#ffffff" : "#2a3a4a"}
              strokeWidth={selectedId === "fars" ? 3 : 1.5}
              filter="url(#shadow)"
              className="cursor-pointer transition-all duration-150"
              onClick={() => onSelectRegion("fars")}
              onMouseEnter={() => onHoverRegion("fars")}
              onMouseLeave={() => onHoverRegion(null)}
              role="button"
              aria-label={`Fars Province, intensity ${r.intensity}`}
            />
          );
        })()}

        {/* Region: Khorasan (northeast) */}
        {(() => {
          const r = regions.find((r) => r.id === "khorasan")!;
          return (
            <polygon
              key="khorasan"
              points="510,100 640,90 680,200 600,260 500,220 490,140"
              fill={intensityColor(
                r.intensity,
                hoveredId === "khorasan",
                selectedId === "khorasan"
              )}
              stroke={selectedId === "khorasan" ? "#ffffff" : "#2a3a4a"}
              strokeWidth={selectedId === "khorasan" ? 3 : 1.5}
              filter="url(#shadow)"
              className="cursor-pointer transition-all duration-150"
              onClick={() => onSelectRegion("khorasan")}
              onMouseEnter={() => onHoverRegion("khorasan")}
              onMouseLeave={() => onHoverRegion(null)}
              role="button"
              aria-label={`Khorasan Area, intensity ${r.intensity}`}
            />
          );
        })()}

        {/* Region: Persian Gulf Waters (south, water area) */}
        {(() => {
          const r = regions.find((r) => r.id === "gulf")!;
          return (
            <polygon
              key="gulf"
              points="120,480 280,470 340,540 300,620 160,610 100,550"
              fill={intensityColor(
                r.intensity,
                hoveredId === "gulf",
                selectedId === "gulf"
              )}
              stroke={selectedId === "gulf" ? "#ffffff" : "#2a3a4a"}
              strokeWidth={selectedId === "gulf" ? 3 : 1.5}
              filter="url(#shadow)"
              className="cursor-pointer transition-all duration-150"
              onClick={() => onSelectRegion("gulf")}
              onMouseEnter={() => onHoverRegion("gulf")}
              onMouseLeave={() => onHoverRegion(null)}
              role="button"
              aria-label={`Persian Gulf Waters, intensity ${r.intensity}`}
            />
          );
        })()}

        {/* Label annotations for key regions */}
        <text x="400" y="190" className="fill-gray-300 text-xs" textAnchor="middle" fontSize="14">
          Tehran
        </text>
        <text x="470" y="495" className="fill-gray-300 text-xs" textAnchor="middle" fontSize="12">
          Hormuz
        </text>
        <text x="370" y="360" className="fill-gray-300 text-xs" textAnchor="middle" fontSize="12">
          Isfahan
        </text>
        <text x="370" y="470" className="fill-gray-300 text-xs" textAnchor="middle" fontSize="12">
          Fars
        </text>
        <text x="590" y="180" className="fill-gray-300 text-xs" textAnchor="middle" fontSize="13">
          Khorasan
        </text>
        <text x="200" y="560" className="fill-gray-300 text-xs" textAnchor="middle" fontSize="13">
          Gulf
        </text>
      </svg>
      {/* Legend overlay */}
      <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-3 py-2 rounded flex items-center gap-4">
        <span className="flex items-center gap-1"><span className="inline-block w-4 h-3 rounded-sm" style={{background: 'rgba(100, 180, 100, 0.8)'}}></span> Low</span>
        <span className="flex items-center gap-1"><span className="inline-block w-4 h-3 rounded-sm" style={{background: 'rgba(220, 170, 50, 0.8)'}}></span> Med</span>
        <span className="flex items-center gap-1"><span className="inline-block w-4 h-3 rounded-sm" style={{background: 'rgba(210, 100, 30, 0.8)'}}></span> High</span>
        <span className="flex items-center gap-1"><span className="inline-block w-4 h-3 rounded-sm" style={{background: 'rgba(180, 30, 30, 0.8)'}}></span> Critical</span>
      </div>
    </div>
  );
}
