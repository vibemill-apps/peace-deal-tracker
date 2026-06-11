"use client";

import { useState } from "react";
import { regions, newsFeed } from "@/lib/data";
import MapPanel from "@/lib/components/MapPanel";
import SidePanel from "@/lib/components/SidePanel";

export default function Home() {
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);

  const selectedRegion = regions.find((r) => r.id === selectedRegionId) ?? null;

  // Maintain a simple timestamp for "live" feel
  const lastNewsUpdate = "2026-06-11 17:15 UTC";

  return (
    <div className="h-screen w-full bg-gray-1050 text-gray-100 flex flex-col overflow-hidden">
      {/* Minimal header */}
      <header className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800 shrink-0">
        <h1 className="text-lg font-semibold tracking-tight">
          Iran Peace Tracker
        </h1>
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Last update: {lastNewsUpdate}
          </span>
          <a
            href={newsFeed[0]?.url ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:text-sky-300 underline underline-offset-2"
          >
            Source: NPR
          </a>
        </div>
      </header>

      {/* Main content: map + side panel */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map area — takes ~70% */}
        <div className="flex-[7] p-2">
          <div className="h-full rounded-lg overflow-hidden bg-gray-900 border border-gray-800">
            <MapPanel
              regions={regions}
              selectedId={selectedRegionId}
              onSelectRegion={setSelectedRegionId}
              hoveredId={hoveredRegionId}
              onHoverRegion={setHoveredRegionId}
            />
          </div>
        </div>

        {/* Side panel — takes ~30% */}
        <div className="flex-[3] p-2 pl-0">
          <SidePanel region={selectedRegion} />
        </div>
      </div>
    </div>
  );
}
