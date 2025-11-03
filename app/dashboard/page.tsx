"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import BuildingCard from "@/components/dashboard/BuildingCard";
import { Building } from "@/lib/types/building";
import { formatTimeAgo } from "@/lib/utils/timeAgo";
import { fetchBuildings } from "@/lib/services/buildings.service";
import { getTotalVisitorsCount } from "@/lib/services/analytics.service";
import { exportBuildingsToCSV } from "@/lib/utils/csvExport";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [buildingsLoading, setBuildingsLoading] = useState(true);
  const [totalVisitors, setTotalVisitors] = useState<number>(0);

  // Handle CSV download
  const handleDownloadCSV = () => {
    if (buildings.length === 0) {
      alert("Ingen bygg å eksportere.");
      return;
    }

    const timestamp = new Date().toISOString().split("T")[0];
    const filename = `bygg_${timestamp}.csv`;
    exportBuildingsToCSV(buildings, filename);
  };

  // Fetch buildings from database
  const loadBuildings = async () => {
    setBuildingsLoading(true);
    try {
      const { data, error } = await fetchBuildings(50, "created_at", false);

      if (error) {
        console.error("Error fetching buildings:", error);
      } else {
        setBuildings(data || []);
      }
    } catch (error) {
      console.error("Error in loadBuildings:", error);
    } finally {
      setBuildingsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadBuildings();
    }
  }, [user]);

  // Fetch total visitors count
  useEffect(() => {
    async function loadVisitorsCount() {
      try {
        const { count, error } = await getTotalVisitorsCount();

        if (error) {
          console.error("Error fetching visitors count:", error);
        } else {
          setTotalVisitors(count || 0);
        }
      } catch (error) {
        console.error("Error in loadVisitorsCount:", error);
      }
    }

    if (user) {
      loadVisitorsCount();
    }
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Hei!</h1>
        <p className="text-gray-600">
          Her kan du følge med på hva som rører seg inne på plattformen.
        </p>
      </div>

      {/* Engagement Stats */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Engasjement
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatsCard label="Antall besøkende" value={totalVisitors.toString()} />
          <StatsCard label="Antall bygg" value={buildings.length.toString()} />
        </div>
      </div>

      {/* Buildings Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Bygg</h2>
          <button
            onClick={handleDownloadCSV}
            disabled={buildingsLoading || buildings.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <DownloadIcon className="h-4 w-4" />
            Last ned som .csv
          </button>
        </div>

        {buildingsLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
          </div>
        ) : buildings.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <p className="text-gray-600">Ingen bygg funnet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildings.map((building) => (
              <BuildingCard
                key={building.id}
                id={building.id}
                name={building.name}
                image_url={building.image_url}
                earlier_use={building.earlier_use}
                timeAgo={formatTimeAgo(building.created_at)}
                building={building}
                onUpdate={loadBuildings}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  );
}
