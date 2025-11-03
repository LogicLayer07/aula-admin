"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function HelpPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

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
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Hjelp</h1>
        <p className="text-gray-600">
          Finn svar på dine spørsmål eller kontakt support.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Ofte stilte spørsmål
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-1">
                Hvordan legger jeg til et nytt bygg?
              </h4>
              <p className="text-sm text-gray-600">
                Gå til hovedsiden og klikk på "Legg til nytt bygg"-knappen.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">
                Hvordan redigerer jeg bygginformasjon?
              </h4>
              <p className="text-sm text-gray-600">
                Klikk på "Rediger"-knappen på byggkortet du ønsker å endre.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">
                Hvordan laster jeg ned data?
              </h4>
              <p className="text-sm text-gray-600">
                Bruk "Last ned som .csv"-knappen på hovedsiden for å eksportere
                data.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Kontakt support
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Trenger du mer hjelp? Ta kontakt med oss.
          </p>
          <div className="flex gap-4">
            <button className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
              Send e-post
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Ring oss
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
