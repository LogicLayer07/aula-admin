"use client";

import { X } from "lucide-react";
import Image from "next/image";

type CancelPlacementModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function CancelPlacementModal({
  isOpen,
  onClose,
  onConfirm,
}: CancelPlacementModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-neutral-200 dark:border-neutral-700">
          <h2 className="text-lg font-normal text-neutral-900 dark:text-neutral-100">
            Nytt bygg
          </h2>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-4 py-2 text-sm bg-[#FBFBFB] text-neutral-600 dark:text-neutral-400
                     hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            <span>Lukk</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 py-24 text-center space-y-8">
          {/* Icon */}
          <div className="flex justify-center">
            <Image
              src="/assets/Modal/cancel.png"
              alt="Cancel"
              width={64}
              height={64}
              className="w-8 h-8"
            />
          </div>

          {/* Title */}
          <h3 className="text-xl font-normal text-neutral-900 dark:text-neutral-100">
            Er du sikker på at du
            <br />
            ønsker å slette?
          </h3>

          {/* Description */}
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-sm mx-auto">
            Informasjonen du har lagt til
            <br />
            for dette bygget vil bli borte.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="p-6 pt-0 grid grid-cols-2 gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3.5 bg-[#213624] dark:bg-neutral-700
                     text-white dark:text-neutral-100 text-sm font-medium
                     rounded-lg hover:bg-[#2a4530] dark:hover:bg-neutral-600
                     transition-colors active:scale-[0.98]"
          >
            Ja slett
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-3.5 bg-neutral-200 dark:bg-neutral-800
                     text-neutral-900 dark:text-neutral-100 text-sm font-medium
                     rounded-lg hover:bg-neutral-300 dark:hover:bg-neutral-700
                     transition-colors active:scale-[0.98]"
          >
            Ja, avbryt
          </button>
        </div>
      </div>
    </div>
  );
}

