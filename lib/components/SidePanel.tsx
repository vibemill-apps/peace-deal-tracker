"use client";
import { RegionData, newsFeed } from "@/lib/data";

interface SidePanelProps {
  region: RegionData | null;
}

export default function SidePanel({ region }: SidePanelProps) {
  if (!region) {
    return (
      <div className="bg-gray-900 text-gray-300 p-4 rounded-lg h-full flex items-center justify-center italic text-sm">
        Click a region on the map to see details.
      </div>
    );
  }

  // Mini-chart: simple horizontal bar for confidence & avoided strikes
  const barMax = 100;
  return (
    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg h-full overflow-y-auto space-y-4">
      <h3 className="text-2xl font-bold text-gray-100 border-b border-gray-700 pb-2">
        {region.name}
      </h3>
      <div className="text-xs text-gray-400">Last updated: {region.lastUpdated}</div>

      {/* Key stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-800 rounded p-3">
          <div className="text-xl font-bold text-sky-300">{region.airstrikesAvoided}</div>
          <div className="text-xs text-gray-400">Airstrikes Avoided</div>
        </div>
        <div className="bg-gray-800 rounded p-3">
          <div className="text-xl font-bold text-amber-300">{region.ceasefireConfidence}%</div>
          <div className="text-xs text-gray-400">Ceasefire Confidence</div>
        </div>
      </div>

      {/* Deal proximity label */}
      <div className="bg-gray-800 rounded p-3">
        <div className="text-xs text-gray-400">Deal Status</div>
        <div className="text-sm font-medium mt-1">{region.dealProximityLabel}</div>
      </div>

      {/* Quote */}
      <div className="italic text-sm text-gray-300 border-l-2 border-sky-500 pl-3">
        &ldquo;{region.keyQuote}&rdquo;
        <div className="text-xs text-gray-500 mt-1 not-italic">— an official</div>
      </div>

      {/* Mini bar chart: Ceasefire Confidence */}
      <div>
        <div className="text-xs text-gray-400 mb-1">Ceasefire Confidence</div>
        <div className="h-3 bg-gray-700 rounded overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded transition-all duration-500"
            style={{ width: `${region.ceasefireConfidence}%` }}
          />
        </div>
      </div>

      {/* Mini bar chart: Airstrikes Avoided (relative to max 20) */}
      <div>
        <div className="text-xs text-gray-400 mb-1">Airstrikes Avoided (relative)</div>
        <div className="h-3 bg-gray-700 rounded overflow-hidden">
          <div
            className="h-full bg-red-500 rounded transition-all duration-500"
            style={{ width: `${Math.min((region.airstrikesAvoided / 20) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* News feed snippet */}
      <div className="pt-2 border-t border-gray-700">
        <div className="text-xs text-gray-400 mb-2">Related headlines</div>
        {newsFeed.slice(0, 3).map((item, idx) => (
          <div key={idx} className="text-xs mb-2">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:text-sky-300 transition-colors"
            >
              {item.headline}
            </a>
            <div className="text-gray-500">{item.source} · {item.timestamp}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
