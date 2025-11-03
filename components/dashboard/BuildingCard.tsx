"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPinHouse, House, Tractor, GraduationCap, Factory, HouseHeart, Store, Handshake, Shield, Package, Shapes, type LucideIcon } from "lucide-react";
import { Building } from "@/lib/types/building";
import EditBuildingModal from "@/components/modals/EditBuildingModal";

interface BuildingCardProps {
  id: string;
  name: string;
  image_url: string | null;
  earlier_use: string | null;
  timeAgo: string;
  building: Building;
  onUpdate?: () => void;
}

// Norwegian translations for building types
const buildingTypeLabels: Record<string, string> = {
  "unknown": "Vet ikke",
  "residential": "Bolig",
  "farm": "Gård",
  "school": "Skole",
  "industrial": "Industri",
  "health": "Helse",
  "shop-office": "Butikk/kontor",
  "assembly-hall": "Forsamlingshus",
  "municipal-building": "Kommunehus",
  "warehouse": "Lager",
  "other": "Annet"
};

// Map earlier_use values to icons and colors
const getEarlierUseConfig = (earlierUse: string | null) => {
  const use = earlierUse?.toLowerCase() || "";

  // Unknown / not provided
  if (!use) {
    return { icon: MapPinHouse, color: "bg-gray-600 text-white", label: buildingTypeLabels["unknown"] };
  }
  // Define mappings for different building types
  // Prioritize lucide-react icons for mappings
  if (use.includes("lager") || use.includes("warehouse")) {
    return { icon: Package, color: "bg-[#1E696C] text-white", label: buildingTypeLabels["warehouse"] };
  }
  if (use.includes("gård") || use.includes("gard") || use.includes("farm") || use.includes("landbruk")) {
    return { icon: Tractor, color: "bg-[#216B25] text-white", label: buildingTypeLabels["farm"] };
  }
  if (use.includes("butikk") || use.includes("shop") || use.includes("store") || use.includes("kontor") || use.includes("office")) {
    return { icon: Store, color: "bg-[#461D4D] text-white", label: buildingTypeLabels["shop-office"] };
  }
  if (use.includes("fabrikk") || use.includes("factory") || use.includes("industri")) {
    return { icon: Factory, color: "bg-gray-700 text-white", label: buildingTypeLabels["industrial"] };
  }
  if (use.includes("skole") || use.includes("school")) {
    return { icon: GraduationCap, color: "bg-[#4F371C] text-white", label: buildingTypeLabels["school"] };
  }
  if (use.includes("forsamling") || use.includes("assembly")) {
    return { icon: Handshake, color: "bg-purple-600 text-white", label: buildingTypeLabels["assembly-hall"] };
  }
  if (use.includes("kommune") || use.includes("municipal")) {
    return { icon: Shield, color: "bg-indigo-600 text-white", label: buildingTypeLabels["municipal-building"] };
  }
  if (use.includes("helse") || use.includes("health") || use.includes("sykehus") || use.includes("hospital")) {
    return { icon: HouseHeart, color: "bg-[#702D2D] text-white", label: buildingTypeLabels["health"] };
  }
  if (use.includes("bolig") || use.includes("residential") || use.includes("hus") || use.includes("house")) {
    return { icon: House, color: "bg-[#213624] text-white", label: buildingTypeLabels["residential"] };
  }
  // Default fallback
  return { icon: Shapes, color: "bg-[#6D6A6A] text-white", label: buildingTypeLabels["other"] };
};

export default function BuildingCard({
  id,
  name,
  image_url,
  earlier_use,
  timeAgo,
  building,
  onUpdate,
}: BuildingCardProps) {
  const config = getEarlierUseConfig(earlier_use);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEditClick = () => {
    setIsEditModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
  };

  const handleUpdateSuccess = () => {
    setIsEditModalOpen(false);
    if (onUpdate) {
      onUpdate();
    }
  };

  const handleViewInMap = () => {
    // Open the aula-web map with the building's coordinates
    const webUrl = process.env.NEXT_PUBLIC_WEB_URL || 'http://localhost:3001';
    const mapUrl = `${webUrl}/map?lat=${building.lat}&lng=${building.lng}&zoom=17&buildingId=${building.id}`;
    window.open(mapUrl, '_blank');
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
        {/* Time Ago - Above Image */}
        <div className="px-4 pt-4 pb-3">
          <p className="text-sm text-gray-500">{timeAgo}</p>
        </div>

        {/* Image with padding - Only show if image_url exists */}
        {image_url ? (
          <div className="px-4">
            <div className="relative h-64 w-full bg-gray-100 rounded-2xl overflow-hidden">
              <Image
                src={image_url}
                alt={name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>
        ) : (
          <div className="px-4">
            <div className="relative h-64 w-full bg-gray-100 rounded-2xl overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <config.icon className="h-16 w-16 text-gray-400" />
                <p className="text-sm text-gray-500 mt-2">Ingen bilde</p>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          {/* Type Badge - Below Image */}
          <div className="mb-4">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium ${config.color}`}
            >
              <config.icon className="h-4 w-4" />
              {config.label}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{name}</h3>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleViewInMap}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <MapPinIcon className="h-4 w-4" />
              Vis i kart
            </button>
            <button
              onClick={handleEditClick}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <EditIcon className="h-4 w-4" />
              Rediger
            </button>
          </div>
        </div>
      </div>

      {/* Edit Building Modal */}
      <EditBuildingModal
        isOpen={isEditModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleUpdateSuccess}
        building={building}
      />
    </>
  );
}

function MapPinIcon({ className }: { className?: string }) {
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
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

function EditIcon({ className }: { className?: string }) {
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
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
      />
    </svg>
  );
}
